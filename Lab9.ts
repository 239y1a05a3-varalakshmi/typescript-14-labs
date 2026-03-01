function move(direction: "up" | "down" | "left" | "right"): void {
  console.log(`Moving ${direction}`);
}

function formatValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(Math.round(value));
  }
}
move("up");
move("right");
formatValue("typescript");
formatValue(5.7);
