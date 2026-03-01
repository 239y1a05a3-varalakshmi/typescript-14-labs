interface Student {
  name: string;
  marks: number;
}
interface StudentList extends Array<Student> {}
const students: StudentList = [
  { name: "Nandini", marks: 85 },
  { name: "Vyshnavi", marks: 92 },
  { name: "Saipriya", marks: 78 }
];
students.forEach((student) => {
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});
type PointType = {
  x: number;
  y: number;
};
interface PointInterface {
  x: number;
  y: number;
}
function printPoint(point: PointType | PointInterface): void {
  console.log(`x = ${point.x}, y = ${point.y}`);
}
printPoint({ x: 15, y: 10 });
printPoint({ x: 7, y: 12 });