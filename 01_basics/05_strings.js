
// ==========================================
// JAVASCRIPT STRINGS
// ==========================================

// 1. STRING DECLARATION
let str1 = "Hello";
let str2 = 'JavaScript';
let str3 = `World`;

console.log(str1, str2, str3);


// 2. STRING CONCATENATION
let firstName = "Devesh";
let lastName = "Saini";

let fullName = firstName + " " + lastName;
console.log(fullName);


// 3. TEMPLATE LITERALS
let age = 21;

console.log(`My name is ${firstName} and I am ${age} years old.`);


// 4. STRING LENGTH
let str = "Hello JavaScript";

console.log(str.length); // 16


// 5. ACCESSING CHARACTERS
console.log(str[0]);       // H
console.log(str.charAt(1)); // e


// 6. UPPERCASE AND LOWERCASE
console.log(str.toUpperCase()); // HELLO JAVASCRIPT
console.log(str.toLowerCase()); // hello javascript


// 7. FIND INDEX
console.log(str.indexOf("Java")); // 6


// 8. SLICE (Extract part of string)
console.log(str.slice(0, 5)); // Hello


// 9. REPLACE
console.log(str.replace("Hello", "Hi")); // Hi JavaScript


// 10. INCLUDES (Check if text exists)
console.log(str.includes("Java")); // true


// 11. TRIM (Remove outer spaces)
let text = "  Hello World  ";
console.log(text.trim()); // Hello World


// 12. SPLIT (Convert string into array)
console.log(str.split(" ")); // ["Hello", "JavaScript"]


// 13. REPEAT
console.log("Hi ".repeat(3)); // Hi Hi Hi


// 14. STRING COMPARISON
console.log("Hello" === "Hello"); // true
console.log("Hello" === "hello"); // false


// 15. ESCAPE CHARACTERS
console.log("Hello\nWorld"); // New line
console.log("Hello\tWorld"); // Tab
console.log("He said \"Hi\""); // Double quotes
console.log("C:\\Users\\Devesh"); // Backslash


// 16. STRING IMMUTABILITY
let str4 = "Hello";

str4[0] = "Y"; // Cannot change individual character

console.log(str4); // Hello

// Create a new string instead
str4 = "Y" + str4.slice(1);

console.log(str4); // Yello


// 17. STRING CONVERSION
let num = 100;
let converted = String(num);

console.log(converted);        // "100"
console.log(typeof converted); // string

