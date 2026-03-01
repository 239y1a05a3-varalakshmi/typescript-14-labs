class Student {
  public name: string;
  public age: number;
  private rollNo: number;
  constructor(name: string, age: number, rollNo: number) {
    this.name = name;
    this.age = age;
    this.rollNo = rollNo;
  }
  showRollNo(): void {
    console.log("Roll Number:", this.rollNo);
  }
}
const student1 = new Student("Srividya", 21, 10);
console.log("Name:", student1.name);
console.log("Age:", student1.age);
student1.showRollNo();