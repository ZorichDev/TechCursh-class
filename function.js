// function functionName(){
//  code to be executed}
// without parameters
function greet(){
    console.log("welcome back, Franzor!")

} 

greet()
// with parameters
function farewell(name){
    console.log("see you again" + name)
}

farewell("Esther")

function add (){
    let a = 5
    let b =10
    return(a + b)
}
console.log(add())

function addition(a , b){
    return a + b
}

console.log(addition(2, 3))

function isAdult(age){
    return age >=18
}

console.log(isAdult(20))
console.log(isAdult(16))