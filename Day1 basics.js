

// 1. Even or Odd Checker
let number = 7;
if (number % 2 === 0) {
  console.log(`${number} is Even`);
} else {
  console.log(`${number} is Odd`);
}

// 2. Simple Calculator
let a = 10;
let b = 5;
let operator = "*";
let result;

if (operator === "+") {
  result = a + b;
} else if (operator === "-") {
  result = a - b;
} else if (operator === "*") {
  result = a * b;
} else if (operator === "/") {
  result = a / b;
} else {
  result = "Invalid operator";
}
console.log(`Result: ${result}`);

// 3. Maximum of Three Numbers
let x = 12, y = 24, z = 18;
let max;

if (x >= y && x >= z) {
  max = x;
} else if (y >= x && y >= z) {
  max = y;
} else {
  max = z;
}
console.log(`Maximum number is: ${max}`);


// 4. Multiplication Table (1 to 10)
let num = 6;
console.log(`Multiplication Table of ${num}`);
for (let i = 1; i <= 10; i++) {
  console.log(`${num} x ${i} = ${num * i}`);
}

// 5. Sum of Numbers from 1 to N
let N = 10;
let sum = 0;

for (let i = 1; i <= N; i++) {
  sum += i;
}
console.log(`Sum from 1 to ${N} is: ${sum}`);
