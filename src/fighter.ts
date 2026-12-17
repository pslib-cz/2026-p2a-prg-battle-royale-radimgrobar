import { Enemy } from "./Enemy";

export class Fighter extends Enemy {
  private bonusDamage: number;

  constructor(name: "fighter", damage: number = 10, maxHealth: number = 100, bonusDamage: number = 3) {
    super(damage, maxHealth, name);
    this.bonusDamage = bonusDamage;
  }
  attack(opponent: Enemy): void {
      opponent.recieveDamage(this.damage + this.bonusDamage)
  }
}