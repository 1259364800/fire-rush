export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create(): void {
    const { centerX, centerY } = this.cameras.main;

    this.add.text(centerX, centerY - 200, '游戏场景', {
      fontSize: '48px',
      color: '#00F0FF'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY - 120, '这里将实现跑酷 + 射击核心玩法', {
      fontSize: '24px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    const player = this.add.sprite(centerX, centerY + 200, 'player');
    player.setScale(1.5);

    const backButton = this.add.text(80, 60, '返回', {
      fontSize: '28px',
      color: '#0A0A12',
      backgroundColor: '#FF00A0',
      padding: { x: 24, y: 10 }
    })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    backButton.on('pointerdown', () => {
      this.scene.start('MenuScene');
    });

    this.input.keyboard?.on('keydown-ESC', () => {
      this.scene.start('MenuScene');
    });
  }

  update(): void {}
}
