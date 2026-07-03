export interface Vec2 {
  x: number;
  y: number;
}

export type Lane = 0 | 1 | 2;

export interface PlayerStats {
  maxHp: number;
  hp: number;
  attack: number;
  fireRate: number;
  moveSpeed: number;
  lane: Lane;
}
