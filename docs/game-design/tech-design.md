# 《火力狂奔》技术设计文档

## 1. 技术选型

| 层级 | 技术 | 说明 |
|---|---|---|
| 游戏框架 | **Phaser 3** | 2D 游戏开发，生态成熟，vibe coding 友好 |
| 构建工具 | **Vite** | 快速热更新，现代前端工具链 |
| 语言 | **TypeScript** | 类型安全，便于长期维护 |
| 状态管理 | **Zustand / 原生对象** | 局外成长数据持久化 |
| 本地存储 | `localStorage` / 微信 `wx.setStorage` | 保存进度、解锁状态 |
| 资源格式 | PNG、WebP、JSON、OGG/MP3 | 2D 精灵、图集、音效 |

---

## 2. 目标平台

### 第一阶段：H5 / 浏览器
- 优先在浏览器中完成核心循环验证
- 便于调试和快速迭代

### 第二阶段：微信小游戏
- 添加微信小游戏适配层
- 接入登录、分享、广告、排行榜等开放能力

---

## 3. 项目结构

```
fire-rush/
├── public/
│   ├── assets/
│   │   ├── images/          # 精灵图、背景、UI
│   │   ├── atlases/         # 图集（Texture Atlas）
│   │   ├── audio/           # 音效、音乐
│   │   └── particles/       # 粒子配置
│   └── index.html
├── src/
│   ├── main.ts              # 游戏入口
│   ├── config.ts            # Phaser 配置
│   ├── scenes/
│   │   ├── BootScene.ts     # 预加载
│   │   ├── MenuScene.ts     # 主菜单
│   │   ├── GameScene.ts     # 核心游戏场景
│   │   ├── BossScene.ts     # BOSS 战场景（或合并到 GameScene）
│   │   └── ResultScene.ts   # 结算界面
│   ├── entities/
│   │   ├── Player.ts        # 玩家角色
│   │   ├── Bullet.ts        # 子弹
│   │   ├── Gate.ts          # 增益门
│   │   ├── Enemy.ts         # 敌人
│   │   └── Boss.ts          # BOSS
│   ├── managers/
│   │   ├── RunManager.ts    # 单局流程控制
│   │   ├── SpawnManager.ts  # 敌人和门生成
│   │   ├── InputManager.ts  # 输入处理
│   │   └── SaveManager.ts   # 存档管理
│   ├── systems/
│   │   ├── ShootingSystem.ts   # 射击逻辑
│   │   ├── MovementSystem.ts   # 移动逻辑
│   │   ├── DamageSystem.ts     # 伤害计算
│   │   └── GateSystem.ts       # 门解锁逻辑
│   ├── data/
│   │   ├── weapons.ts       # 武器配置
│   │   ├── gates.ts         # 门配置
│   │   ├── enemies.ts       # 敌人配置
│   │   └── upgrades.ts      # 升级/天赋配置
│   ├── types/
│   │   └── index.ts         # 类型定义
│   └── utils/
│       └── helpers.ts       # 工具函数
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 4. 核心类设计

### 4.1 Player（玩家）

```typescript
interface PlayerConfig {
  maxHp: number;
  attack: number;
  fireRate: number;      // 每秒射击次数
  moveSpeed: number;     // 左右换道速度
  lane: number;          // 当前跑道索引
}

class Player extends Phaser.GameObjects.Sprite {
  hp: number;
  maxHp: number;
  attack: number;
  fireRate: number;
  lane: number;
  target: Gate | Enemy | null;

  changeLane(direction: -1 | 1): void;
  takeDamage(amount: number): void;
  applyBuff(buff: Buff): void;
}
```

### 4.2 Gate（增益门）

```typescript
interface GateConfig {
  type: 'attack' | 'fireRate' | 'hp';
  value: number;
  lockHp: number;        // 锁血
  state: 'locked' | 'unlocked';
}

class Gate extends Phaser.GameObjects.Container {
  type: GateType;
  value: number;
  lockHp: number;
  state: GateState;

  onHit(damage: number): void;      // 被子弹击中
  unlock(): void;                   // 切换为解锁状态
  onPlayerEnter(player: Player): void;
}
```

### 4.3 Bullet（子弹）

```typescript
class Bullet extends Phaser.GameObjects.Sprite {
  damage: number;
  owner: 'player' | 'enemy';
  target: Phaser.GameObjects.GameObject;

  update(): void;
  onHit(target: GameObject): void;
}
```

### 4.4 Enemy（敌人）

```typescript
interface EnemyConfig {
  type: 'blocker' | 'charger' | 'shooter' | 'suicide';
  hp: number;
  speed: number;
  damage: number;
  behavior: BehaviorType;
}

class Enemy extends Phaser.GameObjects.Sprite {
  hp: number;
  damage: number;

  update(delta: number): void;
  takeDamage(amount: number): void;
}
```

### 4.5 Boss（BOSS）

```typescript
interface BossConfig {
  name: string;
  hp: number;
  phases: BossPhase[];
}

class Boss extends Phaser.GameObjects.Container {
  hp: number;
  maxHp: number;
  currentPhase: number;

  enterPhase(phaseIndex: number): void;
  takeDamage(amount: number): void;
  update(delta: number): void;
}
```

---

## 5. 核心系统

### 5.1 射击系统

- 玩家自动锁定射程内最近目标
- 射击冷却由 `fireRate` 控制
- 子弹使用对象池复用
- 命中后触发伤害计算和视觉反馈

### 5.2 门解锁系统

- 门初始为锁定状态，带护盾特效
- 子弹命中门时扣减 `lockHp`
- `lockHp <= 0` 时切换为解锁状态
- 未解锁状态下玩家穿过门触发扣血

### 5.3 生成系统

- 按固定距离或时间生成门和敌人
- 生成逻辑可配置：难度曲线、门类型权重
- BOSS 在达到关底时触发

### 5.4 存档系统

保存内容：
- 金币、零件、芯片数量
- 武器解锁与等级
- 角色解锁
- 天赋树进度
- 成就完成情况

---

## 6. 输入方案

### H5 / 移动端

- 点击屏幕左侧：向左换道
- 点击屏幕右侧：向右换道
- 滑动：左右快速换道
- （可选）支持键盘方向键用于 PC 调试

### 微信小游戏

- 使用 `wx.onTouchStart` 获取触摸位置
- 将触摸事件映射到 Phaser 输入系统

---

## 7. 性能考虑

- 使用对象池管理子弹、敌人、粒子
- 背景使用视差滚动，避免大图片
- 敌人/门超出屏幕后及时销毁
- 粒子特效控制在合理数量内
- 微信小游戏注意控制 Draw Call 和总包体大小

---

## 8. 开发里程碑

### Milestone 1：核心验证（1-2 周）
- 角色自动跑 + 左右换道
- 自动射击 + 子弹对象池
- 3 种基础门 + 锁定/解锁机制
- 1 个 BOSS + 失败/通关结算

### Milestone 2：玩法深度（2-3 周）
- 多武器系统
- 门特效（穿透、散射、冰冻等）
- 多关卡 + 精英敌人
- 数值平衡调整

### Milestone 3：长线系统（2-3 周）
- 局外成长
- 角色 + 模块系统
- 成就 + 每日挑战
- 微信小游戏适配

---

## 9. 待决策事项

- [ ] 是否使用物理引擎？（Matter.js / Arcade Physics / 自研 AABB）
- [ ] 单场景还是多场景？（GameScene 内包含 BOSS，或独立 BossScene）
- [ ] 局外成长数据是否需要服务端？（单机 localStorage 先行）
- [ ] 是否需要广告变现方案？（复活广告、双倍收益等）
