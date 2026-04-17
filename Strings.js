// length of a string
let stringText = "this is a class on string methods"
console.log(stringText.length)

let capitalLetter = stringText.toUpperCase()
let smallLetter = stringText.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)

// trim trimstart and trimend
let str = " Hello, World!"
let trimmedStr = str.trim()
let frontTrimmedStr = str.trimStart()
let endTrimmedStr = str.trimEnd()

console.log(trimmedStr)
console.log(frontTrimmedStr)
console.log(endTrimmedStr)

let signupName = " Esther"
let signinName = "Esther"

if ((signupName.trim())=== signinName){
    console.log("welcome back Esther")
}else {
    console.log("invalid password")
}

// indexOf and includes
let user_email = "francis29@techcrush@gmail.com"
let email_index = user_email.indexOf("@")
console.log(email_index)

let email_contains_at = user_email.includes("@")
console.log(email_contains_at)


// startsWith and endsWith
let userName = "techCrush Esther 6"
let starts =userName.startsWith("techCrush")
console.log(starts)

let ends = userName.endsWith("6")
console.log(ends)

// slice and substring
let teststring = "my name is Francis"
let slicedString = teststring.slice(-10)
let substringString = teststring.substring(2)
console.log(slicedString)
console.log(substringString)

// replace and replaceAll
const text = "Esther is a techie. Esther loves coding and Esther love programming"
const replacedText = text.replace("Esther", "Francis")
const replaceAllText = text.replaceAll("Esther", "chinazor")
console.log(replacedText)
console.log(replaceAllText)


// classwork

const msg = "HeLLo, world!"
 let trimmed = msg.trim();
 console.log(trimmed)

 console.log(trimmed.startsWith("world"));
 console.log(trimmed.endsWith("world!"));

 let lower = trimmed.toLowerCase();
 console.log(lower);

 console.log(trimmed.indexOf("world"))

 let replaced = trimmed.replace("world", "Esther");
 console.log(replaced)

 let replacedAll = trimmed.replaceAll("world", "Francis");
 console.log(replacedAll)

 let replaceL = trimmed.replace("L", "1");
 console.log(replaceL)

 let chars = trimmed.slice(3, 9);
 console.log(chars)


//  split
const sentence ="language: python, java, c++"
const splitsentence = sentence.split(" ")
console.log(splitsentence)

let example = "she is a gal , she is a teacher, she is eating"
console.log(example.split("she"))
