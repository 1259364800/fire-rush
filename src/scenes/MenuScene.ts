export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create(): void {
    const { centerX, centerY } = this.cameras.main;

    this.add.text(centerX, centerY - 120, '火力狂奔', {
      fontSize: '64px',
      color: '#00F0FF',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY - 40, '直线跑酷 + Roguelike 动作射击', {
      fontSize: '24px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

    const startButton = this.add.text(centerX, centerY + 80, '开始游戏', {
      fontSize: '40px',
      color: '#0A0A12',
      backgroundColor: '#00F0FF',
      padding: { x: 40, y: 16 }
    })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startButton.on('pointerdown', () => {
      this.scene.start('GameScene');
    });

    startButton.on('pointerover', () => {
      startButton.setStyle({ backgroundColor: '#FFFFFF' });
    });

    startButton.on('pointerout', () => {
      startButton.setStyle({ backgroundColor: '#00F0FF' });
    });

    this.input.keyboard?.on('keydown-ENTER', () => {
      this.scene.start('GameScene');
    });
  }
}
