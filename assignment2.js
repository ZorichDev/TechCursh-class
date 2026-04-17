// part 1
const str = "Nigeria is awesome";
console.log(str.substring(0, 7));  
console.log(str.slice(11));         
console.log(str.slice(8, 10));      

// part  2
const names = "John, Jane, Doe";
const arr = names.split(", ");
console.log(arr);                    
console.log(arr.join(" "));          

const path = "/user/home/docs";
const parts = path.split("/");
console.log(parts);                  
console.log(parts[2]);               

// part 3
const email = "user@example.com";
console.log(email.split("@")[0]);    
console.log(email.endsWith(".com")); 
console.log(email.replace("@", " AT ")); 