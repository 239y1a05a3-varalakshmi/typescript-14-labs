enum Direction {
  Up,
  Down,
  Left,
  Right
}

enum Status {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}

function printStatusOrDirection(value: Direction | Status): void {
  console.log("Value:", value);
}

printStatusOrDirection(Direction.Up);
printStatusOrDirection(Status.SUCCESS);
