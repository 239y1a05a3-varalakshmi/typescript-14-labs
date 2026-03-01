class Student {
  public name: string;
  public age: number;
  private rollNo: number;
  readonly id: number;

  constructor(name: string, age: number, rollNo: number, id: number) {
    this.name = name;
    this.age = age;
    this.rollNo = rollNo;
    this.id = id;
  }

  showRollNo(): void {
    console.log("Roll Number:", this.rollNo);
  }
}
const student1 = new Student("Varalakshmi", 19, 1, 5001);
console.log("Name:", student1.name);
console.log("Age:", student1.age);
console.log("ID:", student1.id);
student1.showRollNo();
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  makeSound(): void {
    console.log("Animal makes a sound");
  }
}
class Dog extends Animal {
  breed: string;
  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
  makeSound(): void {
    console.log("Woof! Woof!");
  }
}
const animal1 = new Animal("Animal");
const dog1 = new Dog("Buddy", "Golden Retriever");
animal1.makeSound();
dog1.makeSound();
console.log("Dog Name:", dog1.name);
console.log("Dog Breed:", dog1.breed);

