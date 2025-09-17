// lab2.js
// COMP 3123 - Full Stack Development - Lab 2
// StudentID: 101508478

console.log("===== Exercise 1 =====");
const numbers = [1, 2, 3, 4, 5];
const square = (n) => n * n;
for (const num of numbers) {
  console.log(`Square of ${num} is ${square(num)}`);
}

console.log("\n===== Exercise 2 =====");

const capitalize = ([first, ...rest]) =>
  first.toUpperCase() + rest.join("");

console.log(capitalize("hello")); 
console.log(capitalize("world")); 

console.log("\n===== Exercise 3 =====");

const colors = ["red", "green", "blue", "yellow"];
const capitalizedColors = colors.map(capitalize);
console.log(capitalizedColors);

console.log("\n===== Exercise 4 =====");

const values = [5, 12, 25, 30, 7, 50];
const filteredValues = values.filter((v) => v >= 20);
console.log(filteredValues);

console.log("\n===== Exercise 5 =====");

const arr = [1, 2, 3, 4];
const sum = arr.reduce((acc, curr) => acc + curr, 0);
const product = arr.reduce((acc, curr) => acc * curr, 1);
console.log(`Sum: ${sum}, Product: ${product}`);

console.log("\n===== Exercise 6 =====");

class Car {
  constructor(model, year) {
    this.model = model;
    this.year = year;
  }

  displayInfo() {
    return `${this.model} (${this.year})`;
  }
}

class Sedan extends Car {
  constructor(model, year, balance) {
    super(model, year);
    this.balance = balance;
  }

  displayInfo() {
    return `${super.displayInfo()} with balance $${this.balance}`;
  }
}

const car1 = new Car("Toyota", 2020);
console.log(car1.displayInfo());

const sedan1 = new Sedan("Honda Civic", 2022, 25000);
console.log(sedan1.displayInfo());
