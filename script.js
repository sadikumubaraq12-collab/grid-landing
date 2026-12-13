console.log("welcome to js")

//variable
console.log("username");

const seconduser ="malik;"
console.log("seconduser");

let car = ["benz", "matrix","dodge"]
console.log(car);

car.push("manua");
console.log(car)
car.unshift("lambo");
console.log(car);
car.pop();
console.log(car);
car.shift();
console.log(car)

console.log(car[2])

const studentOneDetails = {
    name: "Dayo",
    age: 20,
    student: true,
    favouriteCourses: ["frontend", "Data Analysis"]
}


const students =[
    {
    name: "Dayo",
   age: 20,
   student: true,
   favouriteCourses: ["UI/UX", " Cybersecurity"] 
    }, {
        name:"malik",
        age:30,
        student:true,
        favouriteCourses:["Data Analysis", "backend"]
    }, {
        name:"sodiq",
        age:15,
        student:true,
        favouriteCourses:["UI/UX", "frontend"]
    }, {
        name:"muhammad",
        age:24,
        student:true,
    favouriteCourses:["Cybersecurity", "Data Analysis"]
    }
]




console.log(students[3].favouriteCourses[0])


function myFunc(text) {
    console.log(text)
}


myFunc("this is my first function")
myFunc("running for second function")


function sum(num1, num2){
    console.log(num1 + num2)
}

sum(20, 50)
sum(100, 200)


function minus(num3, num4){
    console.log(num3 - num4)
}

minus(50, 30)
minus(200, 100)

function divide(num5, num6){
    console.log(num5 / num6)
}

divide(20, 10)
divide(50, 10)

function multiply(num7, num8){
    console.log(num7 * num8)
}

multiply(100, 200)
multiply(10, 10)

const student =[
    {
        name:"abdulsomod",
        age:45,
        course:"cyber security"
    }
]

function displayStudents() {
    students.forEach(function(student) {
        console.log(student.name);
        console.log(student.age);
        console.log(student.course);
    });
}

function welcomeUser(user) {
    let text = `Hello ${user}`
    return text;
}
console.log(welcomeUser("ayo"));
alert(welcomeUser("Mubaraq"))

// control flow



//conditionals

//if...else
    const laptopType ='samsung'
if(laptopType == "HP") {
    console.log("HP is a phone")
} else if (laptopType =="Dell") {
    console.log("Dell is not a bad Laptop")
} else {
    console.log("I guess the laptop is samsung")
}

    //ternary operator
let laptopOwner = laptopType == "Hp" ? "Owolabi" : "Ayodele"

    //switch
const day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the workweek!");
    break;
  case "Friday":
    console.log("Almost the weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("It's the weekend!");
    break;
  default:
    console.log("Just a regular day.");
}


//loops
//for
for(let i = 0; i < car.length; i++){
}


//while
let count = 1;

while (count <= 5) {
  console.log("Count is: " + count);
  count++; // Important: update the variable so the loop eventually stops
}

let olagunjuWinch =document.getElementById("olagunjunisawinch");
console.log(olagunjuWinch);


let muhammad = document.getElementById("nun")
console.log(muhammad);
muhammad.src ="assets/images/icon-arrow-right.svg"