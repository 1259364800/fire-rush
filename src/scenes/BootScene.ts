export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    this.createPlaceholderTextures();
  }

  create(): void {
    this.add.text(this.cameras.main.centerX, this.cameras.main.centerY, '加载中...', {
      fontSize: '32px',
      color: '#00F0FF'
    }).setOrigin(0.5);

    this.time.delayedCall(500, () => {
      this.scene.start('MenuScene');
    });
  }

  private createPlaceholderTextures(): void {
    const graphics = this.add.graphics();

    graphics.fillStyle(0x00F0FF, 1);
    graphics.fillRect(0, 0, 64, 64);
    graphics.generateTexture('player', 64, 64);

    graphics.clear();
    graphics.fillStyle(0xFF00A0, 1);
    graphics.fillRect(0, 0, 64, 64);
    graphics.generateTexture('enemy', 64, 64);

    graphics.clear();
    graphics.fillStyle(0x8B5CF6, 1);
    graphics.fillRect(0, 0, 64, 128);
    graphics.generateTexture('gate', 64, 128);

    graphics.clear();
    graphics.fillStyle(0xFFFFFF, 1);
    graphics.fillCircle(12, 12, 12);
    graphics.generateTexture('bullet', 24, 24);

    graphics.destroy();
  }
}
