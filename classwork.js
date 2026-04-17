// using the map method , create a new array where each number is doubled
const number = [1, 2, 3, 4, 5];
const doubled = number.map(num => num * 2)
console.log(doubled)

// return scores greater than equal to 300 
const scores =[250, 300, 350, 200, 400, 180, 160];
const result = scores.filter(score => score >= 300);
console.log(result)

// get me sum of all items in the array
const numbers = [2000, 3000, 400, 100, 600];
const total = numbers.reduce((acc, num) => acc + num, 0);
console.log(total)

// add green AND and remove red from the array
const colors = ["blue", "yellow", "red"];
colors.pop();
colors.push("green");
console.log(colors)