import { Bullet } from '../entities/Bullet';
import { Player } from '../entities/Player';

export class ShootingSystem {
  private bullets: Phaser.GameObjects.Group;
  private lastFireTime: number = 0;

  constructor(scene: Phaser.Scene) {
    this.bullets = scene.add.group({
      classType: Bullet,
      maxSize: 100,
      runChildUpdate: true
    });
  }

  update(time: number, _delta: number, player: Player, targets: Phaser.GameObjects.Components.Transform[]): void {
    const fireRate = player.getFireRate();
    if (time - this.lastFireTime > 1000 / fireRate) {
      this.fire(player, targets);
      this.lastFireTime = time;
    }
  }

  private fire(player: Player, targets: Phaser.GameObjects.Components.Transform[]): void {
    const bullet = this.bullets.get() as Bullet;
    if (!bullet) return;

    const target = this.findNearestTarget(player, targets);
    let angle = -Math.PI / 2;

    if (target) {
      angle = Phaser.Math.Angle.Between(player.x, player.y, target.x, target.y);
    }

    bullet.fire(player.x, player.y - 40, angle);
  }

  private findNearestTarget(player: Player, targets: Phaser.GameObjects.Components.Transform[]): Phaser.GameObjects.Components.Transform | null {
    let nearest: Phaser.GameObjects.Components.Transform | null = null;
    let minDistance = Infinity;

    for (const target of targets) {
      const distance = Phaser.Math.Distance.Between(player.x, player.y, target.x, target.y);
      if (target.y < player.y && distance < minDistance) {
        minDistance = distance;
        nearest = target;
      }
    }

    return nearest;
  }
}
