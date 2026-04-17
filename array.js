let iteam1 = "bread"
let iteam2 = "milk"
let iteam3 = "eggs"
let iteam4 = "butter"
let iteam5 = "cheese"

let iteams = ["bread", "milk", "egg", 1, true]
console.log(iteams[0])
console.log(iteams.length)

// forEach
let fruits = ["apple", "banana", "orange", "mango"]
let names = ["John", "Jane", "Doe"]

fruits.forEach(function(fruit){
    console.log("I eat " + fruit)
})

names.forEach(function(name){
    console.log("Tech_crush_2026_cohort_6 " + name)
})

// map
let scores = [90 , 80 , 70 , 60 , 50]
let newScores = scores.map( x => {
    console.log("as a good teacher, i want to add marks to all my students")
    return x + 5
}) // arrow function
console.log(newScores)

let students = ["John", "Jane", "Doe"]
let nameTag = students.map(function(love){
    return "Tech_crush_2026_cohort_6 " + love
})
console.log(nameTag)

// filter
let jambScores = [200 , 250 , 300 , 150 , 180, 280 ,290 ,100]
let passed = jambScores.filter((score) => {
    return score >= 200
})
console.log(passed)

let ages = [18 , 25 , 30 , 15 , 17 , 19 , 20 ,  45 , 12 , 2 , 13 , 56 , 11 , 8]

let adults = ages.filter((age) => {
    return age >= 18
})
console.log(adults)

// find
const studentsNames = ["john", "john", "Ada" , "doe" , "jane"]
const found = studentsNames.find((name)=>{
    return name === "john"
})
console.log(found)

// reduce
let cartPrices = [1500, 800, 2200, 450, 1000];

// Add all prices together
let total = cartPrices.reduce(function(accumulator, currentPrice) {
    return accumulator + currentPrice;
}, 0); // 0 is the starting value

console.log(total); // 5950

// Arrow function version
let grandTotal = cartPrices.reduce((acc, price) => acc + price, 0);
console.log(grandTotal); // 5950

// push , pop , shift , unshift
let colors = ["red" , "blue" , "green"]
colors.push("yellow")

let lastColor = colors.pop();
console.log(colors);
console.log(lastColor);

let firstColor = colors.shift();
console.log(colors);
console.log(firstColor);

let newLength = colors.unshift("purple");
console.log(colors);
console.log(newLength)

/**

 * the return type for push and unshift is the new length of the array after the operation,

 *  while pop and shift return the removed element from the array.

 */
