export class Bullet extends Phaser.GameObjects.Sprite {
  private speed: number = 1200;
  private velocity: Phaser.Math.Vector2 = new Phaser.Math.Vector2();
  private isActive: boolean = false;

  constructor(scene: Phaser.Scene) {
    super(scene, -1000, -1000, 'bullet');
    this.setActive(false);
    this.setVisible(false);
  }

  fire(x: number, y: number, angle: number): void {
    this.setPosition(x, y);
    this.setActive(true);
    this.setVisible(true);
    this.isActive = true;
    this.velocity.set(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed);
    this.setRotation(angle + Math.PI / 2);
  }

  update(_time: number, delta: number): void {
    if (!this.isActive) return;

    const dt = delta / 1000;
    this.x += this.velocity.x * dt;
    this.y += this.velocity.y * dt;

    const camera = this.scene.cameras.main;
    if (this.x < -50 || this.x > camera.width + 50 || this.y < -50 || this.y > camera.height + 50) {
      this.recycle();
    }
  }

  recycle(): void {
    this.setActive(false);
    this.setVisible(false);
    this.setPosition(-1000, -1000);
    this.isActive = false;
  }
}
