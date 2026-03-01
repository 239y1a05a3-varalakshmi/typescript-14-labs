//Task 1
function greetUser(name: string, title?: string): void {
    if (title) {
    console.log(`Hello, ${title} ${name}!`);
  } else {
    console.log(`Hello, ${name}!`);
  }
}
greetUser("varalakshmi");
greetUser("chandrika", "Dr.");
//Task 2
const addNumbers = (a: number, b: number): number => {
  return a + b;
};

console.log("Sum:", addNumbers(40, 20));
