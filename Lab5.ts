// Task 1
function greetUser(name: string, title: string = "Ms."): void {
  console.log(`Hello, ${title} ${name}!`);
}

greetUser("varalakshmi");
greetUser("lakshmi", "Dr.");

// Task 2
type Operation = (a: number, b: number) => number;

const add: Operation = (a, b) => a + b;
const multiply: Operation = (a, b) => a * b;

console.log("Addition:", add(6, 2));
console.log("Multiplication:", multiply(6, 2));
