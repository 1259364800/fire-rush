import { Lane } from '../types';

export class Player extends Phaser.GameObjects.Sprite {
  private targetLane: Lane = 1;
  private laneWidth: number = 140;
  private centerX: number = 0;
  private lerpFactor: number = 0.25;
  private fireRate: number = 5;
  private damage: number = 10;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player');
    this.centerX = x;
  }

  setLaneConfig(laneWidth: number, lerpFactor: number): void {
    this.laneWidth = laneWidth;
    this.lerpFactor = lerpFactor;
  }

  getFireRate(): number {
    return this.fireRate;
  }

  getDamage(): number {
    return this.damage;
  }

  changeLane(direction: -1 | 1): void {
    const newLane = Phaser.Math.Clamp(this.targetLane + direction, 0, 2) as Lane;
    this.targetLane = newLane;
  }

  update(): void {
    const targetX = this.centerX + (this.targetLane - 1) * this.laneWidth;
    this.x = Phaser.Math.Linear(this.x, targetX, this.lerpFactor);
  }
}
