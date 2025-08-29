
// Single line Comment

/* Multiline Comment */

let a=5;
let b=2;

console.log("a = ", a," &b = ", b);
console.log("a+b = ", a+b);
console.log("a-b = ", a-b);
console.log("a*b = ", a*b);
console.log("a/b = ", a/b);
console.log("a%b = ", a%b); // Modulus
console.log("a**b = ", a**b); // a to the power b
console.log("a++ = ", a++); 
console.log("a++ = ", ++a);

//Assignment operator are: =, +=, *=, %=, **=

// Comparison operator
// >,>=, <,<=,==,!=,===,!==
let x=9;
let y ="5";
console.log("x == y ", x==y);

console.log("x === y ", x===y);

//Logical operator
// &&, ||, !

if(x>6)console.log("True");
else if(x==6)console.log("Same");
else console.log("False");

// Ternary Operator

console.log(x>18? "Adult":"not Adult");
let age = x>18? "Adult":"not Adult";
x>18? console.log("Adult"):console.log("not Adult") ;

// MDN Docs

// Input

// Get user to input a number using prommpt("Enter a number:"). Check if the number is a multiple of 5 or not

// alert("hello!");

// let  num= prompt("Enter a number: ");

// if(num%5==0)console.log("Yes");
// else console.log("No");

//HW
// 80-100 A
// 70-80 B
// 60-69 C
//50-59 D
// 0-49 F


// we can use prompt to get input

let  marks= prompt("Enter a number: ");
if(marks>=80)console.log("A");
else if(marks>=70 && marks<80)console.log("B");
else if(marks>=60 && marks<70)console.log("C");
else if(marks>=50 && marks<60)console.log("D");
else console.log("F");