// ------------------------------------------
// Day 2: Functions & Arrays – Functions, Arrays, Array Methods
// ------------------------------------------

// 6. Reverse a String Function
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log("Reverse of 'hello' is:", reverseString("hello"));


// ------------------------------------------

// 7. Count Even Numbers in an Array
function countEvenNumbers(arr) {
  let count = 0;
  for (let num of arr) {
    if (num % 2 === 0) {
      count++;
    }
  }
  return count;
}
console.log("Even numbers count:", countEvenNumbers([1, 2, 3, 4, 5, 6]));


// ------------------------------------------

// 8. Find Maximum in Array
function findMax(arr) {
  if (arr.length === 0) return null;
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
console.log("Maximum number:", findMax([10, 22, 5, 100, 33]));


// ------------------------------------------

// 9. Remove Duplicates from Array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log("Array without duplicates:", removeDuplicates([1, 2, 2, 3, 4, 4, 5]));


// ------------------------------------------

// 10. Sum of All Elements in Array
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
console.log("Sum of array:", sumArray([1, 2, 3, 4, 5]));