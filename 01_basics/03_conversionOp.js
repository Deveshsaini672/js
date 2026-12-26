// 1. STRING CONVERSION

let score = 100;
let str = String(score);

console.log(str);        // "100"
console.log(typeof str); // string


// 2. NUMBER CONVERSION

let age = "21";
let num = Number(age);

console.log(num);        // 21
console.log(typeof num); // number

console.log(Number("123"));      // 123
console.log(Number("Hello"));    // NaN
console.log(Number(true));       // 1
console.log(Number(false));      // 0
console.log(Number(null));       // 0
console.log(Number(undefined));  // NaN


// 3. BOOLEAN CONVERSION

console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean("Hello"));  // true
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false
console.log(Boolean(undefined));// false


// 4. STRING TO NUMBER USING parseInt()

console.log(parseInt("100"));     // 100
console.log(parseInt("100.50"));  // 100

// 5. STRING TO DECIMAL USING parseFloat()

console.log(parseFloat("100.50")); // 100.5
console.log(parseFloat("25.75"));  // 25.75