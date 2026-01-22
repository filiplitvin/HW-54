//task 1
let number = 1;
while (number <= 10) {
  console.log(number);
  number++;
}
// task 2
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 1) {
    continue;
  }
  console.log(i);
}
// task 3
for (let a = 1; a <= 10; a++) {
  console.log(a * 7);
}
// task 4
let n = 5;
for (let currentNumber = 1; currentNumber <= 10; currentNumber++) {
  if (currentNumber >= n) {
    break;
  }
  console.log(currentNumber);
}
// task 5
let numberX = 1;
while (numberX <= 20) {
  numberX++;
  if (numberX % 3 === 0) {
    continue;
  }
  console.log(numberX);
}
