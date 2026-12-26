"use strict" //treat all js code as newer version

//alert(3+2) we are using nodejs not browser therefore can't use this

// 1. Number
let age = 21;
let price = 99.5;

// 2. String
let name = "Devesh";
let city = 'Delhi';

// 3. Boolean
let isStudent = true;
let isLoggedIn = false;

// 4. Undefined
let marks;
console.log(marks); // undefined

// 5. Null
let value = null;

// 6. Object
let student = {
    name: "Devesh",
    age: 21
};

// 7. Array
let fruits = ["Apple", "Mango", "Banana"];

// 8. Function
function greet() {
    console.log("Hello");
}

// typeof operator (checks data type)
console.log(typeof age);       // number
console.log(typeof name);      // string
console.log(typeof isStudent); // boolean
console.log(typeof marks);     // undefined
console.log(typeof value);     // object (JavaScript quirk)
console.log(typeof student);   // object
console.log(typeof fruits);    // object
console.log(typeof greet);     // function