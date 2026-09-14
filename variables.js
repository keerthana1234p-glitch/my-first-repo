// ARITHMETIC OPERATORS 
let age=20;
age +=5;
age -=5;
console.log(age);

let price=10;
price *=3;
console.log(price)

let number=20;
number /=4;
console.log(number);

let num =25;
num -=5;
console.log(num);


// COMPARISON OPERATOR
// they are used to compare two values 
let a = 10;
let b = 5;

console.log(a > b);
console.log(a < b);
console.log(a === b);
console.log(a !== b);
console.log(10===10);
console.log(10 ==="10");

// AND 
let age1= 20;

console.log(age1 > 18 && age1 < 30);




let marks=90
if (marks >=90){
    console.log("pass");
} else{
    console.log("just pass");
}



students = [
    { name: "Raj", java: 85, python: 90, dbms: 78 },
    { name: "Keerthi", java: 92, python: 88, dbms: 95 },
    {name:"sharath",java: 56, python: 90, dbms: 78 },
    {name:"sanjana",java: 55, python: 59, dbms: 99 },
    {name:"tejas",java: 23, python: 98, dbms: 57 },
    {name:"tejaswini",java: 78, python: 87, dbms: 89 },
    {name:"santhosh",java: 96, python: 76, dbms: 67 },
    {name:"meghana",java: 78, python: 97, dbms: 78 },
    {name:"harshitha",java: 86, python: 87, dbms: 98 },
    {name:"pallavi",java: 96, python: 76, dbms: 58 }
]

for (let student of students){
    let total = student.java + student.python + student.dbms;
     if (total >= 250) {
        console.log(student.name, total, "Eligible to distniction");
    } else if (total >= 150) {
        console.log(student.name, total, "Just Pass");
    } else {
        console.log(student.name, total, "Fail");
    }
}

// Q3 
let age2=20

if (age2>=18) {
    console.log("eligible to vote")
} else{
    console.log("not eligible")
}

// Q4 
let marks1=90
if (marks1 > 85){
    console.log("A grade")
} else if (marks1 > 70){
    console.log("B grade")
} else if (marks1 > 55){
    console.log("C grade")
} else if (marks1 >45){
    console.log("Pass")
} else {
    console.log("Fail")
}

// LOOPS
for (let i=1; i<6; i++){
    console.log("learn till end")
}

// Function with parameters
function greet(name){
    console.log("Hello" +name)
}
greet("Raj");
greet("Keerthi");

function add(a,b){
    return a+b;
}
let result=add(10,20);
console.log(result);