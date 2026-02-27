class Player {
    nickname;
    _health = 100;
    level;
    API_KEY = "dfsafsdasdfad";
    constructor(nickname, level) {
        this.nickname = nickname;
        this.level = level;
    }
    takeDamage(damage) {
        this._health -= damage;
    }
    set health(new_health) {
        if (new_health <= 0) {
            this._health += 0;
        }
        else if (new_health > 100) {
            this._health = 100;
        }
        else {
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
    weapon;
    constructor(nickname, level, weapon) {
        super(nickname, level);
        this.weapon = weapon;
    }
}
let w1 = new Warrior("Uni", 3, "sword");
const arr_str = ["a", "b", "c", "d"];
const arr_number = [1, 2, 3, 4];
export {};
//# sourceMappingURL=main.js.map