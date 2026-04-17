// Array Methods (Basic/Standard)
// These are methods that operate directly on arrays but do not necessarily take a function as an argument.
//  They are used for simple operations like adding, removing, or manipulating array elements.

// Examples:

// push() – adds one or more elements to the end

// pop() – removes the last element

// shift() – removes the first element

// unshift() – adds one or more elements to the beginning

// concat() – merges two or more arrays

// slice() – returns a shallow copy of a portion of an array

// splice() – adds/removes elements at a specific index

// indexOf() – finds the index of an element

// Higher-Order Array Methods
// These are array methods that take a function (callback) as an argument and are used for
//  functional programming patterns like iteration, transformation, filtering, or reduction. 
// They often return a new array or value.

// Examples:

// map() – transforms each element and returns a new array

// filter() – returns a new array with elements that pass a test

// reduce() – reduces the array to a single value (e.g., sum)

// forEach() – executes a function for each element (no return value)

// some() – checks if at least one element passes a test

// every() – checks if all elements pass a test

// find() – returns the first element that passes a test

// sort() – sorts elements (can take a comparator function)

// Summary of Differences
// Aspect	Array Methods (Basic)	Higher-Order Array Methods
// Argument	Usually take primitive values, indices, or arrays	Always take a callback function as an argument
// Purpose	Direct array manipulation (add, remove, access)	Iteration, transformation, filtering, aggregation
// Return Value	Often the modified array, length, or element	Often a new array or a single computed value
// Mutability	Many mutate the original array (e.g., push, splice)	Most do not mutate the original array (e.g., map, filter)
// Use Case	Simple operations like adding/removing elements	Complex data processing in functional style
// Example Comparison


// Basic array method
let fruits = ["apple", "banana"];
fruits.push("orange"); 
console.log(fruits); 

// Higher-order array method
let numbers = [1, 2, 3, 4];
let doubled = numbers.map(n => n * 2); 
console.log(doubled); 
console.log(numbers); 

