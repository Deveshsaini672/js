
// ==========================================
// JAVASCRIPT DATE & TIME
// ==========================================


// 1. CURRENT DATE AND TIME

let now = new Date();

console.log(now); // Current date and time


// 2. CREATING DATES

let date1 = new Date(); // Current date and time

let date2 = new Date("2026-12-26"); // Specific date

let date3 = new Date(2026, 11, 26); // Year, month (0-11), day

let date4 = new Date(2026, 11, 26, 10, 30, 0);
// Year, month, day, hours, minutes, seconds

console.log(date2);
console.log(date3);
console.log(date4);


// 3. GETTING DATE AND TIME VALUES

let date = new Date();

console.log(date.getFullYear()); // Year
console.log(date.getMonth());    // Month (0-11)
console.log(date.getDate());     // Day of month (1-31)
console.log(date.getDay());      // Day of week (0-6)

console.log(date.getHours());    // Hours (0-23)
console.log(date.getMinutes());  // Minutes (0-59)
console.log(date.getSeconds());  // Seconds (0-59)
console.log(date.getMilliseconds()); // Milliseconds


// 4. SETTING DATE AND TIME

let myDate = new Date();

myDate.setFullYear(2027);
myDate.setMonth(5);       // June (0-11)
myDate.setDate(15);

myDate.setHours(10);
myDate.setMinutes(30);
myDate.setSeconds(0);

console.log(myDate);


// 5. CONVERTING DATE TO STRING

let today = new Date();

console.log(today.toString());
console.log(today.toDateString());     // Date only
console.log(today.toTimeString());     // Time only
console.log(today.toISOString());      // ISO format
console.log(today.toLocaleDateString()); // Local date
console.log(today.toLocaleTimeString()); // Local time


// 6. GETTING TIMESTAMP

let timestamp = Date.now();

console.log(timestamp); // Milliseconds since Jan 1, 1970


// 7. DATE COMPARISON

let dateA = new Date("2026-12-25");
let dateB = new Date("2026-12-26");

console.log(dateA < dateB);  // true
console.log(dateA > dateB);  // false
console.log(dateA.getTime() === dateB.getTime()); // false


// 8. ADDING DAYS TO A DATE

let d = new Date();

d.setDate(d.getDate() + 5); // Add 5 days

console.log(d);


// 9. DATE DIFFERENCE

let start = new Date("2026-12-20");
let end = new Date("2026-12-26");

let difference = end - start;

let days = difference / (1000 * 60 * 60 * 24);

console.log(days); // 6


// 10. CUSTOM DATE FORMATTING

let customDate = new Date();

let day = customDate.getDate();
let month = customDate.getMonth() + 1;
let year = customDate.getFullYear();

console.log(`${day}/${month}/${year}`);


// 11. GETTING DAY NAME

let daysName = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
];

console.log(daysName[customDate.getDay()]);


// 12. GETTING MONTH NAME

let monthsName = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"
];

console.log(monthsName[customDate.getMonth()]);

