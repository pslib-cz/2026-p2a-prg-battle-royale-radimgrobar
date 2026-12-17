export abstract class Enemy {
  protected currentHealth: number;
  protected maxHealth: number;
  protected damage: number;
  protected name: string;

  constructor(damage: number, maxHealth: number, name:string) {
    this.damage = damage;
    this.maxHealth = maxHealth;
    this.currentHealth = maxHealth;
    this.name = name
  }

  get hp(): number {
    return this.currentHealth;
  }
  get maxHp(): number {
    return this.maxHealth;
  }
  get isAlive(): boolean {
    return this.currentHealth > 0;
  }
  recieveDamage (recievedValue:number): void {
    Math.max(0, this.currentHealth - recievedValue)
  }
  pickOpponent(combatants: Enemy[]): Enemy | null {
    const targets = combatants.filter((c) => c.isAlive && c !== this)
    const randomIndex = Math.floor(Math.random() * targets.length)
    if (targets.length === 0) {
        return null
    }
    return targets[randomIndex]
  }
  attack(opponent: Enemy): void {
    opponent.recieveDamage(this.damage)
  }
  toString(): string {
    return `Hi, I am ${this.name} and I am ${this.isAlive ? "alive" : "dead"}. My hitpoints are: ${this.currentHealth}`
  }
}