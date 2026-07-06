import { Player } from '../entities/Player';

export class InputManager {
  private scene: Phaser.Scene;
  private player: Player;
  private startX: number = 0;

  constructor(scene: Phaser.Scene, player: Player) {
    this.scene = scene;
    this.player = player;
    this.setupKeyboard();
    this.setupTouch();
  }

  private setupKeyboard(): void {
    const keyboard = this.scene.input.keyboard;
    if (!keyboard) return;

    keyboard.on('keydown-LEFT', () => this.player.changeLane(-1));
    keyboard.on('keydown-RIGHT', () => this.player.changeLane(1));
    keyboard.on('keydown-A', () => this.player.changeLane(-1));
    keyboard.on('keydown-D', () => this.player.changeLane(1));
  }

  private setupTouch(): void {
    const { width, height } = this.scene.cameras.main;

    const zone = this.scene.add.zone(0, 0, width, height)
      .setOrigin(0)
      .setInteractive();

    zone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.startX = pointer.x;
    });

    zone.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      const dx = pointer.x - this.startX;
      const threshold = 30;

      if (Math.abs(dx) > threshold) {
        // 滑动 / 拖拽换道
        this.player.changeLane(dx > 0 ? 1 : -1);
      } else {
        // 点击屏幕左半部分向左，右半部分向右
        const halfWidth = width / 2;
        this.player.changeLane(pointer.x < halfWidth ? -1 : 1);
      }
    });
  }
}
