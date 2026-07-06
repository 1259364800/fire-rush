import { Player } from '../entities/Player';
import { InputManager } from '../managers/InputManager';
import { GAME } from '../config';

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private trackGraphics!: Phaser.GameObjects.Graphics;
  private centerX: number = 0;

  constructor() {
    super({ key: 'GameScene' });
  }

  create(): void {
    this.centerX = this.cameras.main.centerX;

    this.createTrack();

    this.player = new Player(this, this.centerX, GAME.playerY);
    this.player.setLaneConfig(GAME.laneWidth, GAME.laneSwitchSpeed);
    this.add.existing(this.player);

    new InputManager(this, this.player);

    this.add.text(this.centerX, 80, '← → / A D 换道，滑动屏幕换道', {
      fontSize: '20px',
      color: '#FFFFFF'
    }).setOrigin(0.5);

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

  update(): void {
    this.player.update();
    this.scrollTrack();
  }

  private createTrack(): void {
    this.trackGraphics = this.add.graphics();
    this.drawTrack();
  }

  private drawTrack(): void {
    const graphics = this.trackGraphics;
    const { height } = this.cameras.main;
    const laneTotalWidth = GAME.laneWidth * GAME.laneCount;
    const leftX = this.centerX - laneTotalWidth / 2;

    graphics.clear();

    graphics.fillStyle(0x11111F, 1);
    graphics.fillRect(leftX, 0, laneTotalWidth, height);

    graphics.lineStyle(2, 0x00F0FF, 0.3);
    for (let i = 0; i <= GAME.laneCount; i++) {
      const x = leftX + i * GAME.laneWidth;
      graphics.beginPath();
      graphics.moveTo(x, 0);
      graphics.lineTo(x, height);
      graphics.strokePath();
    }
  }

  private scrollTrack(): void {
    // TODO: 实现跑道滚动效果
  }
}
