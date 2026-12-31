
// ==========================================
// 1. BASIC COMPARISON OPERATORS
// ==========================================

let a = 10;
let b = 20;

console.log(a > b);   // false
console.log(a < b);   // true
console.log(a >= b);  // false
console.log(a <= b);  // true
console.log(a == b);  // false
console.log(a != b);  // true


// ==========================================
// 2. == VS ===
// ==========================================

// == checks value (allows type conversion)
console.log(5 == "5");    // true
console.log(10 == "10");  // true

// === checks value AND data type
console.log(5 === "5");   // false
console.log(10 === "10"); // false

// != and !==
console.log(5 != "5");    // false
console.log(5 !== "5");   // true


// ==========================================
// 3. NULL COMPARISON
// ==========================================

console.log(null > 0);   // false
console.log(null == 0);  // false
console.log(null >= 0);  // true


// ==========================================
// 4. UNDEFINED COMPARISON
// ==========================================

console.log(undefined == 0); // false
console.log(undefined > 0);  // false
console.log(undefined < 0);  // false


// ==========================================
// 5. STRING COMPARISON
// ==========================================

// Strings are compared lexicographically
console.log("apple" < "banana"); // true
console.log("A" < "a");          // true
console.log("hello" == "Hello"); // false


// ==========================================
// 6. DIFFERENT DATA TYPE COMPARISON
// ==========================================

// String is converted to number in relational comparison
console.log("2" > 1);    // true
console.log("02" == 2);  // true
console.log("02" === 2); // false


// ==========================================
// 7. ARRAY COMPARISON
// ==========================================

// Arrays are compared by reference
let arr1 = [1, 2, 3];
let arr2 = [1, 2, 3];

console.log(arr1 == arr2);  // false
console.log(arr1 === arr2); // false

let arr3 = arr1;
console.log(arr1 === arr3); // true


// ==========================================
// 8. OBJECT COMPARISON
// ==========================================

let obj1 = { name: "Devesh" };
let obj2 = { name: "Devesh" };

console.log(obj1 == obj2);  // false
console.log(obj1 === obj2); // false

let obj3 = obj1;
console.log(obj1 === obj3); // true


// ==========================================
// 9. BEST PRACTICE
// ==========================================

// Prefer strict comparison (=== and !==)
// Avoid unexpected type conversion

console.log(10 === 10);  // true
console.log(10 !== "10"); // true
