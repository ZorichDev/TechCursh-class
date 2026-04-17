// ============================================
// ONLINE BOOKSTORE ORDER SYSTEM
// ============================================

// TASK 1: Create Variables
let customerName = "Esther";
let customerAge = 25;
let bookTitle = "JavaScript Basics";
let bookPrice = 5000;
let quantity = 3;
let isStudent = true;
// TASK 2: Calculate Total Price using Arithmetic Operators
let totalPrice = bookPrice * quantity;  // 5000 * 3 = 15000
// TASK 3: Use Comparison Operators
let isAdult = customerAge >= 18;           // true (25 >= 18)
let buyingManyBooks = quantity > 3;        // false (3 is not greater than 3)
let isBookFiveThousand = bookPrice == 5000; // true (5000 equals 5000)
// TASK 4: Create Object (Non-Primitive Data Type)
const customerOrder = {
    customerName: customerName,
    bookTitle: bookTitle,
    quantity: quantity,
    totalPrice: totalPrice
};
console.log(customerName);
console.log( customerAge);
console.log( isStudent);
console.log( bookTitle);
console.log(bookPrice);
console.log( quantity);
console.log("COMPARISON CHECKS:");
console.log( isAdult);
console.log(buyingManyBooks);
console.log(isBookFiveThousand);


