//  q1
// let a = 5, b = 10;
// [a, b] = [b, a];
// console.log(a, b); // 10 5

//  q2
// function assignSection(ticketNumber) {
//   if (ticketNumber % 2 === 0) {
//     return "Section A";
//   } else {
//     return "Section B";
//   }
// }
// console.log(assignSection(15)); // Section B

//  q3
// function factorial(n) {
//   if (n === 0 || n === 1) return 1;
//   return n * factorial(n - 1);
// }
// console.log(factorial(5)); // 120

//  q4
// function isPalindrome(str) {
//   let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
//   return cleaned === cleaned.split('').reverse().join('');
// }
// console.log(isPalindrome("A man, a plan, a canal, Panama")); // true

//  q5
// function findLargest(a, b, c) {
//   if (a >= b && a >= c) {
//     return a;
//   } else if (b >= a && b >= c) {
//     return b;
//   } else {
//     return c;
//   }
// }
// console.log(findLargest(10, 25, 17)); // 25

//  q6
// function fibonacci(n) {
//   let arr = [];

//   if (n >= 1) arr.push(0);      
//   if (n >= 2) arr.push(1);      

//   for (let i = 2; i < n; i++) {
//     arr.push(arr[i - 1] + arr[i - 2]);    
//   }

//   return arr;
// }

// console.log(fibonacci(10)); // [0,1,1,2,3,5,8,13,21,34]

//  q7
// function sumOfDigits(num) {
//   let digits = num.toString().split('');
//   let sum = 0;

//   for (let i = 0; i < digits.length; i++) {
//     sum += Number(digits[i]);
//   }

//   return sum;
// }
// console.log(sumOfDigits(12345)); // 15

//  q8
// function isPrime(num) {
//   if (num < 2) return false;
//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) return false;
//   }
//   return true;
// }
// console.log(isPrime(17)); // true

//  q9
// function reverseString(str) {
//   return str.split('').reverse().join('');
// }
// console.log(reverseString("hello")); // "olleh"

//  q10
// function factorialLoop(n) {
//   let result = 1;
//   for (let i = 2; i <= n; i++) {
//     result = result * i;
//   }
//   return result;
// }
// console.log(factorialLoop(5)); // 120
//  q11
// function gcd(a, b) {
//   while (b !== 0) {
//     [a, b] = [b, a % b];
//   }
//   return a;
// }
// console.log(gcd(48, 18)); // 6

//  q12
// function isPerfectNumber(num) {
//   let sum = 0;
//   for (let i = 1; i < num; i++) {
//     if (num % i === 0) sum += i;
//   }
//   return sum === num;
// }
// console.log(isPerfectNumber(28)); // true

//  q13
// function lcm(a, b) {
//   function gcd(x, y) {
//     while (y !== 0) [x, y] = [y, x % y];
//     return x;
//   }
//   return (a * b) / gcd(a, b);
// }
// console.log(lcm(4, 6)); // 12

//  q14
// function removeDuplicates(arr) {
//   return [...new Set(arr)];
// }
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]

//  q15
// function sumArray(arr) {
//   return arr.reduce((sum, val) => sum + val, 0);
// }
// console.log(sumArray([10, 20, 30])); // 60

//  q16
// function findMax(arr) {
//   return Math.max(...arr);
// }
// console.log(findMax([3, 8, 2, 15, 6])); // 15

//  q17
// function findMin(arr) {
//   return Math.min(...arr);
// }
// console.log(findMin([3, 8, 2, 15, 6])); // 2

//  q18
// function commonElements(arr1, arr2) {
//   return arr1.filter(item => arr2.includes(item));
// }
// console.log(commonElements([1, 2, 3], [2, 3, 4])); // [2, 3]

// // q19
// function countOccurrences(arr, val) {
//   return arr.filter(item => item === val).length;
// }
// console.log(countOccurrences([1, 2, 2, 3, 2], 2)); // 3

//  q20
// function findIndex(arr, val) {
//   return arr.indexOf(val);
// }
// console.log(findIndex(["song1", "song2", "song3"], "song2")); // 1

//  q21
// function sortAscending(arr) {
//   return arr.sort((a, b) => a - b);
// }
// console.log(sortAscending([5, 3, 8, 1])); // [1, 3, 5, 8]

//  q22
// function stringToArray(str) {
//   return str.split('');
// }
// console.log(stringToArray("hello")); // ["h", "e", "l", "l", "o"]

//  q23
// function arrayToString(arr) {
//   return arr.join('');
// }
// console.log(arrayToString(["H", "e", "l", "l", "o"])); // "Hello"

//  q24
// function stringLength(str) {
//   return str.length;
// }
// console.log(stringLength("My bio")); // 6

//  q25
// function toUpperCase(str) {
//   return str.toUpperCase();
// }
// console.log(toUpperCase("hello")); // "HELLO"

//  q26
// function toLowerCase(str) {
//   return str.toLowerCase();
// }
// console.log(toLowerCase("HELLO")); // "hello"

//  q27
// function containsSubstring(str, sub) {
//   return str.includes(sub);
// }
// console.log(containsSubstring("This is a test", "test")); // true

//  q28
// function trimWhitespace(str) {
//   return str.trim();
// }
// console.log(trimWhitespace("   hello world   ")); // "hello world"

//  q29
// function getCharAt(str, index) {
//   return str.charAt(index);
// }
// console.log(getCharAt("JavaScript", 4)); // S

//  q30
// function startsWith(str, prefix) {
//   return str.startsWith(prefix);
// }
// console.log(startsWith("user@example.com", "user@")); // true

//  q31
// function endsWith(str, suffix) {
//   return str.endsWith(suffix);
// }
// console.log(endsWith("photo.jpg", ".jpg")); // true

//  q32
// function extractSubstring(str, start, length) {
//   return str.substr(start, length);
// }
// console.log(extractSubstring("Hello world", 0, 5)); // "Hello"

//  q33
// function countdown(seconds) {
//   let timer = setInterval(() => {
//     console.log(seconds);
//     seconds--;
//     if (seconds < 0) clearInterval(timer);
//   }, 1000);
// }
// // countdown(10); // Uncomment to run

//  q34
// function randomBetween(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }
// console.log(randomBetween(1, 6)); // Random number 1-6

//  q35
// function numberToString(num) {
//   return num.toString();
// }
// console.log(numberToString(25)); // "25"

//  q36
// function stringToNumber(str) {
//   return Number(str);
// }
// console.log(stringToNumber("123")); // 123

//  q37
// function getCurrentDateTime() {
//   return new Date();
// }
// console.log(getCurrentDateTime()); // Current date and time

//  q38
// function getDayOfWeek() {
//   const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
//   return days[new Date().getDay()];
// }
// console.log(getDayOfWeek()); // e.g., "Monday"

//  q39
// function arrayContains(arr, val) {
//   return arr.includes(val);
// }
// console.log(arrayContains([1, 2, 3], 2)); // true

//  q40
// function arrayLength(arr) {
//   return arr.length;
// }
// console.log(arrayLength([100, 200, 300])); // 3


//قد ما اخد مني وقت بس اكيد شكرا الكم 