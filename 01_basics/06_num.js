
// ==========================================
// JAVASCRIPT NUMBERS & MATHS
// ==========================================


// 1. NUMBER DECLARATION

let num1 = 10;
let num2 = 20;
let price = 99.99;

console.log(num1);
console.log(typeof num1); // number


// 2. BASIC MATHEMATICAL OPERATIONS

console.log(num1 + num2); // Addition: 30
console.log(num1 - num2); // Subtraction: -10
console.log(num1 * num2); // Multiplication: 200
console.log(num1 / num2); // Division: 0.5
console.log(num1 % num2); // Remainder: 10
console.log(num1 ** 2);   // Power: 100


// 3. INCREMENT AND DECREMENT

let a = 5;

console.log(++a); // Pre-increment: 6
console.log(a++); // Post-increment: 6 (then becomes 7)

console.log(--a); // Pre-decrement: 6
console.log(a--); // Post-decrement: 6 (then becomes 5)


// 4. NUMBER CONVERSION

let score = "100";

console.log(Number(score)); // 100
console.log(parseInt("100.50")); // 100
console.log(parseFloat("100.50")); // 100.5


// 5. NUMBER METHODS

let value = 123.456;

// Convert to string
console.log(value.toString()); // "123.456"

// Fix decimal places
console.log(value.toFixed(2)); // "123.46"

// Check if value is integer
console.log(Number.isInteger(10)); // true
console.log(Number.isInteger(10.5)); // false

// Check if value is NaN
console.log(Number.isNaN(NaN)); // true

// Check if value is finite
console.log(Number.isFinite(100)); // true


// ==========================================
// 6. MATH OBJECT
// ==========================================

// Find PI
console.log(Math.PI);

// Absolute value
console.log(Math.abs(-10)); // 10

// Round to nearest integer
console.log(Math.round(4.6)); // 5

// Always round upward
console.log(Math.ceil(4.2)); // 5

// Always round downward
console.log(Math.floor(4.9)); // 4

// Remove decimal part
console.log(Math.trunc(4.9)); // 4

// Square root
console.log(Math.sqrt(25)); // 5

// Cube root
console.log(Math.cbrt(27)); // 3

// Power
console.log(Math.pow(2, 3)); // 8

// Minimum and maximum
console.log(Math.min(10, 20, 5)); // 5
console.log(Math.max(10, 20, 5)); // 20

// Random number between 0 and 1
console.log(Math.random());

// Random integer between 1 and 10
console.log(Math.floor(Math.random() * 10) + 1);


// 7. PRACTICAL EXAMPLE: RANDOM OTP

let otp = Math.floor(1000 + Math.random() * 9000);
console.log("OTP:", otp);


// 8. CHAINING MATH OPERATIONS

let result = Math.round(10.567 * 100) / 100;
console.log(result); // 10.57


// 9. SPECIAL NUMBER VALUES

console.log(Infinity);
console.log(-Infinity);
console.log(NaN);

console.log(typeof NaN); // number

