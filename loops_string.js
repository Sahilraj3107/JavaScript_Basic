
// for(let i=1;i<=5;i++) {
//     console.log("Apna College");
// }

// Calculate sum of 1 to 5
// let sum=0;
// for(let i=1;i<=5;i++)sum+=i;
// console.log(sum);

let i=8;
while(i>0){
    console.log(i);
    i--;
}

do{
console.log(i);
i--;
}while(i==0);


// for-of loop

let s="Tony";
for(let i of s){
    console.log("i: ", i);
}
 
// for-in loop, use on object

let student = {
    fullName: "Rahul Kumar",
    age: 20,
    cgpa:7.5,
    isPass: true,
}

for(let i in student){
    console.log(i);
}

for(let i in student){
    console.log(student[i]);
}

for(let i =0;i<=100;i++){
    if(i%2==0)console.log(i+" ");
}
// console.log("loop has ended");


function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}


// create a game where you start with any random game number. Ask the user to keep guessing the game number until the user enters correct value.

// let num =getRandomInt(3);
// console.log(num);

// let user =prompt("Guess number: ");
// while(user!=num){
//     let user =prompt("Guess number: ");
// }


// String , string are immutable

let str ="  Sahil Raj    ";
let size =str.length;
let ind =str[0];
for(let i =0;i<size;i++){
    console.log(str[i]);
}

// Template Literals / String Interpolation
let obj = {
    item: "pen",
    price: 10,
};

let output =`the cost of ${obj.item} is ${obj.price}`;

console.log("Apna \n college");
console.log("Apna \t college");

//string methods

// str.toUpperCase()
// str.toLowerCase()
// str.trim()nnremoves whitespaces

console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.trim());

// str.slice(start, end?) return part of string
// str1.concat(str2)
// str.replace(searchVal, newVal)
// str.replaceAll(searchVal, newVal)
// str.charAt(idx)

let fullname = prompt("Enter your full name without giving any space: ");

let username =`@${fullname}${fullname.length}`;
console.log(username);