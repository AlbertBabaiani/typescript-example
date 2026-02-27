interface Damageable {
  health: number;
  takeDamge(damage: number): void;
}

class Player {
  nickname: string;
  private _health: number = 100;
  readonly level: number;
  protected API_KEY: string = "dfsafsdasdfad";

  constructor(nickname: string, level: number) {
    this.nickname = nickname;
    this.level = level;
  }

  public takeDamage(damage: number): void {
    this._health -= damage;
  }

  set health(new_health: number) {
    if (new_health <= 0) {
      this._health += 0;
    } else if (new_health > 100) {
      this._health = 100;
    } else {
      this._health += new_health;
    }
  }

  get health() {
    return this._health;
  }
}

let player1 = new Player("Algo", 2);

player1.takeDamage(50);

player1.health = 23;

console.log(player1.health);

class Warrior extends Player {
  weapon: string;

  constructor(nickname: string, level: number, weapon: string) {
    super(nickname, level);
    this.weapon = weapon;
  }
}

let w1 = new Warrior("Uni", 3, "sword");

const arr_str: string[] = ["a", "b", "c", "d"];
const arr_number: number[] = [1, 2, 3, 4];
