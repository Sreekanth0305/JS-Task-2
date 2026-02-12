//TASK 1 – Primitive Data Types Practice
// String
let Name = "Sreekanth";
console.log(Name);         //Sreekanth
console.log(typeof Name);  //String

// Number
let Age = 25;
console.log(Age);         //25
console.log(typeof Age);  //number

// Boolean
let learningjs = true;
console.log(learningjs);        //true
console.log(typeof learningjs); //boolean

// Undefined
let something;
console.log(something);         //undefined
console.log(typeof something);  //undefined

// Null
let ev = prompt();
console.log(ev);          //null
console.log(typeof ev);   //object

//Explain difference between undefined and null?
//undefined - Variable is declared but not assigned a value.
//null - Intentional empty value assigned by the user.

//TASK 2 – Array Practice

let colors = ["red", "green", "blue", "yellow", "black"];

console.log(colors[0]);                  // red
console.log(colors[colors.length - 1]);  // black
console.log(colors[2]);                 // blue
console.log(colors.length);             // 5

//TASK 3 – Object Practice

let student = {
  name: "Sreekanth",
  skills: ["HTML", "CSS", "JS"],
  experience: "1 year",
  location: "India"
};

console.log(student.name);            // Sreekanth
console.log(student.skills[0]);       // html

student.role = "Frontend Developer";  // Added property

console.log(student);                // {name: 'Sreekanth', skills: Array(3), experience: '1 year', location: 'India', role: 'Frontend Developer'}

//TASK 4 – Basic Calculator

let x = 10;
let y = 3;

console.log(x + y);    //13
console.log(x - y);    //7
console.log(x * y);    //30
console.log(x / y);    //3.33
console.log(x % y);    //1
console.log(x ** y);   //1000

//TASK 5 – Increment & Decrement Logic

let a = 5;

post = a++; 
pre = ++a;   

console.log(post);  //5
console.log(pre);   //7

//Difference
//Post-increment (a++) - Uses value first, then increases.
//Pre-increment (++a) - Increases first, then uses value.

let b = 2;
b = b++;
console.log(b);  //2

//TASK 6 – Power Assignment

let num = 3;
    num **= 4;

console.log(num);  //81

//TASK 7 – Equality Testing

console.log(5 == "5");      // true
console.log(5 === "5");     // false
console.log(0 == false);    // true
console.log(0 === false);   // false

//== - Loose equality (it will see only value)
//=== - Strict equality (it will see both value and type)

//TASK 8 – Login System logic

let username = "sree";
let password = "1234";

if (username === "sree" && password === "1234") {
  console.log("Login Success");
} else {
  console.log("Login Failed");
}                                    //Login Success


//TASK 9 – OR Condition

let role = "admin";

if (role === "admin" || role === "manager") {
  console.log("Access Granted");
}                                   //Access Granted

//TASK 10 – NOT Operator

let user = false;

if (!user) {
  console.log("not logged in");  //NOT logged in
} 


//TASK 11 – Voting Eligibility

let age = 17;

let result = age >= 18 ? "Eligible" : "Not Eligible";
console.log(result);       //Not Eligible


//FINAL TEAM CHALLENGE – Mini Profile System

let user1 = {
  name: "sreekanth",
  age: 22,
  isLoggedIn: true,
  skills: ["JS", "React"]
};

// Print name and first skill
console.log(user1.name);      //sreekanth
console.log(user1.skills[0]); //js

// Check age
if (user1.age >= 18) {
  console.log("major");     //major
}

// Access condition
if (user1.isLoggedIn && user1.age >= 18) {
  console.log("Access Allowed");          
}                                //Access Allowed

// use ternary for login status
let loginStatus = user1.isLoggedIn ? "Logged In" : "Logged Out";
console.log(loginStatus);      //Logged In

// Increase age using increment operator
user1.age = ++user1.age;
console.log(user1.age);  //23

// Add new skill dynamically
user1.skills.push("NodeJS");

console.log(user1);    //{name: 'sreekanth', age: 23, isLoggedIn: true, skills: Array(3)}

