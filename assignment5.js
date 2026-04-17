// Declare three variables
const myName = "Francis Chinazor";
let myAge = 25;
let isStudent = true;

console.log(myName);
console.log(myAge);
console.log(isStudent);

// number 2
// Arrow function that takes two numbers and returns their product
const multiply = (a, b) => a * b;

console.log(multiply("answer", 6, 7));

// number 3
// Function that takes a name parameter and returns a welcome string
function greetUser(name) {
    return `Welcome to TechCrush, ${name}!`;
}

console.log(greetUser("Francis Chinazor")); 


// number 4
// 1. Add 'pineapple' to the end
// 2. Remove the first item
// 3. Log the updated array and its length

const fruits = ["mango", "orange", "banana"];
fruits.push("pineapple");
fruits.shift();
console.log(fruits); 
console.log(fruits.length); 


// number 5
// Use map() to create a NEW array where every number is doubled
// Verify original array is unchanged

const numbers = [3, 6, 9, 12, 15];
const doubledNumbers = numbers.map(num => num * 2);

console.log(doubledNumbers); 
console.log(numbers); 


// number 6
// Create an object called myProfile with 4 properties

const myProfile = {
    name: "Francis Chinazor",
    age: 25,
    country: "Nigeria",
    hobby: "coding"
};

function displayProfile(person) {
    console.log(`${person.name} is ${person.age} years old, lives in ${person.country}, and loves ${person.hobby} with TechCrush.`);
}
displayProfile(myProfile);


// number 7
// Capitalize first letter of first name and make the rest lowercase
// Return full name in format: 'LASTNAME, Firstname'
// Test the function with different inputs

function formatName(firstName, lastName) {
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const formattedFirst = trimmedFirst.charAt(0).toUpperCase() + trimmedFirst.slice(1).toLowerCase();
    return `${trimmedLast.toUpperCase()}, ${formattedFirst}`;
}
console.log(formatName(' francis ', ' chinazor ')); 


// number 8
// Print multiplication table of 5 from 5x1 to 5x10
for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}

// number 9
// Additional string method practice
function getInitials(firstName, lastName) {
    const firstInitial = firstName.trim().charAt(0).toUpperCase();
    const lastInitial = lastName.trim().charAt(0).toUpperCase();
    return `${firstInitial}.${lastInitial}.`;
}

console.log(getInitials(' francis ', ' chinazor')); 

// number 10
// Additional array method practice
// Filter ages that are 18 or older

const ages = [12, 18, 21, 16, 25, 30, 15];
const adults = ages.filter(age => age >= 18);

console.log(adults); 

// number 11