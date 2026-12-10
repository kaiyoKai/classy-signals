import { makeAutoObservable } from "../../src/observable.js";
class StoreExample {
  public firstName: string;
  public lastName: string;
  public level: number;
  public dps: number = 1;
  public birthDate: Temporal.PlainDate;
  public color: string;
  public hp: number = 1;

  levelUp(amount?: number) {
    if (amount && amount > 1) {
      this.level += amount;
    } else {
      this.level++;
    }
    this.calculateHp();
    console.log(`LEVEL UP! YOU ARE NOW LEVEL: [${this.level}]! 🎉`);
  }

  calculateHp() {
    this.hp = this.level * 12.5;
  }
  takeDamage(amount: number, source?: StoreExample) {
    this.hp -= amount;
    console.log("CurrentHP: ", this.hp);
    if (source) {
      console.log(`${source.userName} caused you to take ${amount} damage `);
    }

    if (!this.isAlive) {
      console.log(`${this.userName} died a sad death 💔`);
    }
  }

  attack(other: StoreExample) {
    other.takeDamage(this.dps, this);
  }

  get isAlive() {
    return this.hp > 0;
  }

  get age() {
    return this.birthDate.until(Temporal.Now.plainDateISO(), { largestUnit: "year" }).years;
  }

  get userName() {
    return this.firstName.at(0) + this.lastName;
  }
  get stats() {
    return [
      `Username: ${this.userName}`,
      `Age: ${this.age}`,
      `Level: ${this.level}`,
      `Health: ${this.hp}HP`,
    ].join("\n");
  }

  constructor(
    firstName: string,
    lastName: string,
    birthDate: Temporal.PlainDate,
    level: number,
    color: string,
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthDate = birthDate;
    this.level = level;
    this.color = color;
    this.calculateHp();
    makeAutoObservable(this);
  }
}

function getRandomNum(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const ex1 = new StoreExample(
  "Winston",
  "Overwatch",
  Temporal.PlainDate.from("1990-12-24"),
  1,
  "#B26933",
);

const ex2 = new StoreExample(
  "Genji",
  "Fortnite",
  Temporal.PlainDate.from("1995-10-26"),
  3,
  "#A09930",
);

console.log(ex1.stats);
console.log(ex2.stats);

let round = 0;

function printRoundBanner(round: number) {
  console.log("============================");
  console.log(`Round ${round}: START!`);
  console.log("============================");
}

while (ex1.isAlive && ex2.isAlive) {
  printRoundBanner(round);
  ex1.attack(ex2);
  ex2.attack(ex1);

  console.log(ex1.stats);
  console.log(ex2.stats);
  round++;
}
