

var a= 10 //old varible
let b = 10 // changeable variable

const c = 10 //constant variable

console.log(a)
console.log(b)
console.log(c)


//primitives data types
let string = "Hello World"
console.log(string)

let num = 100
console.log(num)


let boolean = true
console.log(boolean)

let nullValue = null
console.log(nullValue)

let undefinedValue
console.log(undefinedValue)

//non-primitive data types
let array = [1, 2, 3, 4, 5]
console.log(array)

let object = { name: "Nilesh", age: 30 }
console.log(object)

///Control flow statements

//let number= parseInt(prompt("Enter a number between 0 and 100: "))


// if(number >=0 && number <=100){
//     console.log("value is valid")

// if(number>100){
//     console.log("A+")
// }
// else if(number>80){
//     console.log("A")
// }
// else if(number>60){
//     console.log("B")
// }
// else if(number>40){
//     console.log("C")
// }
// else{
//     console.log("Fail")
// }   
// }
// else{
//     console.log("value in valid")
// }

//loops
for(let i=0; i<5; i++){
    console.log("Iteration: " + i)
}

let j = 0
while(j<5){
    console.log("Iteration: " + j)
    j++
}

let k = 0
do{
    console.log("Iteration: " + k)
    k++
}while(k<5);

// funcatons 
// function scan(){
//   //  let name = prompt("Enter your name: ")
//     console.log("Hello, " + name + "!")

// }
// scan()

// let name = prompt("Enter your name: ")

// setTimeout(()=>{
//     const display = (username)=>{
    
//     console.log("Hello, " + username + "!")
// };
// display(name)
// },6000)

//  let sum = (a, b) => a + b
//  setTimeout(()=>{
//     console.log("Sum: " + sum(5, 10))
//     },3000)


  let students={
    name:"Nilesh",
    age:30,
    address:"123 Main St",
    city:"Pune",

 }  

 function displayStudentInfo(student ,callback){
    setTimeout(()=>{
        document.getElementById("output").innerHTML = `
                    <div class="info"><strong>Name:</strong> ${student.name}</div>
                    <div class="info"><strong>Age:</strong> ${student.age}</div>
                    <div class="info"><strong>Address:</strong> ${student.address}</div>
                    <div class="info"><strong>City:</strong> ${student.city}</div>
                `;
    console.log(students);
        callback(student)
    },2000)
 }
 const studentInfo = (student)=>{
    console.log("Student information displayed successfully.")
    console.log(student)
 }
    displayStudentInfo(students,studentInfo)
