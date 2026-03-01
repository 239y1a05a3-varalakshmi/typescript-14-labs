//Task 1
interface User {
  readonly id: number;
  name: string;
  age?: number; 
}
const user1: User = {
  id: 1,
  name: "varalakshmi",
  age: 20
};
console.log("ID:", user1.id);
console.log("Name:", user1.name);
console.log("Age:", user1.age);
//Task 2
interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}
const calc: Calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};
console.log("Addition:", calc.add(20, 6));
console.log("Multiplication:", calc.multiply(20, 6));
