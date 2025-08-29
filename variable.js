console.log("Shradha Khapra");
console.log('Apna College'); 

age =24.65;
fullname ="Tony Stark";
console.log(age); 
console.log(fullname); 

// x=null;
// y=undefined;
isFollow =false;


// Variable rules

// Variable names are case sensitive; "a" & "A" is different.
// Only letter, digits, underscore(_) and $ is allowed. (not even space)
// Only letter, underscore(_) or $ should be 1st character.
// Reserved words cannot be variable names. 

// Cases

// fullName -> Camel Case  (we will use this one)
// full_name -> snake Case
// full-name -> kabab case
// FullName -> Pascal Case


// let,const & var

// var: Variable can be re-declared & updated. A global scope variable.
// let: Variable cannot be re-declared but can be updated. A block scope variable.
// const: Variable cannot be re-declared or updated. A block scope variable.

// ecma-6


// DataType

// Type of primitive dataType
// Number
// String
// Boolean
// Undefined
// Null
// BigInt
// Symbol

console.log(typeof age);

let x =BigInt("123");
console.log(x);

let y= Symbol("Hello!");
console.log(y);

// non-primitive data sype
const student ={
    fullName: "Shradha khapra",
    age : 24,
    cgpa: 8.2,
    isPass: true,
};
console.log(student);

console.log(student["fullName"]);
console.log(student.fullName);



// Home Work
const Pen= {
    fullName : "Parker Jotter Standard CT Ball Pen(Black)",
    price : 270,
    rating : 4,
    isDeal: true,
    offer : 5,
};
console.log(Pen);

// String concept
// "123" +1 -> '1231'

// Practice work

const profile = {
 fullName : "shradhakhapra",
 follower: 569000,
 following: 4,
 isFollow: true,
 numberOfPost : 195,
 bio: "Apna College | Ex-Microsoft, DRDO",
};

console.log(typeof profile);
console.log(typeof profile.fullName);