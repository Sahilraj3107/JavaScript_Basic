function myFunction(msg){ // parameter
    console.log(msg);

}

// myFunction("Hii there! this is Sahil raj");  // argument


//function use to remove redundancy  



// function sum(a,b){
//     return a+b;
// }
// console.log(sum(1,4));

// Arrow function

// const arrowMul= (a,b) => {
//     return a*b;
// };
// console.log(arrowMul(2,5));


arrowMul =7;

// Create a function using the "function" keyword that takes a String as an argument & returns the number of vowels in the string.

function funVowel(str){
    let cnt=0;

    for(let i =0;i<str.length;i++){
        if(str[i]=='a' || str[i]=='e' || str[i]=='i' || str[i]=='o' || str[i]=='u'){cnt++;}
    }
    return cnt;
}

// console.log(funVowel("SahilRaj"));


const arrowVowel = (str) =>{
    let cnt=0;
    for(let i =0;i<str.length;i++){
        if(str[i]==='a' || str[i]==='e' || str[i]==='i' || str[i]==='o' || str[i]==='u'){cnt++;}
    }
    return cnt;
};

// console.log(arrowVowel("SahilRaj"));

// forEach method

// let arr=["ironman","hulk","thor","captainamerica","antman","spiderman"]

// arr=[1,4,86,13]

// arr.forEach((val) => {
//     console.log(val);
// });

// arr.forEach(function multiply(val){
//     console.log(val*2);
// });

// arr.forEach((val, idx,arr)=> {
//   console.log(val, idx, arr); 
// });

// Higher Order Function/Methods   -> forEach

// arr.forEach((val)=> {
//    console.log(val**2);
// });


// let square = (num) => {
//  console.log(num*num);
// };

// arr.forEach(square);


// Some more array methods

//map
// let newArr = arr.map((val) => {
//        return val*2;
// });


// filter
// let Arr =arr.filter((val)=> {
//   return val%2==0;
// });

// console.log(Arr);


// Reduce

// fuction for finding largest number
// const output =arr.reduce((res, curr)=> {
//     return res> curr ? res :curr;
// });

// console.log(output);



//Q1. we are given array marks of students. Filter out of the marks of students that scored 90+;

let arr =[98,24,76,41,90,64,97,93];

let nintyScore =arr.filter((val)=>{
    if(val>90)return val;
});
console.log(nintyScore);

//Q2. Take a number input from user. Create an array numbers from 1 to n.

let num =prompt("Enter a number: ");

let number =[];

for(let i=1;i<=num;i++){
    number.push(i);
}
console.log(number);

// Q3.  Use the reduce method to calculate sum of all numbers in the Array.

let sum =number.reduce((sum, curr)=>{
    return sum+curr;
});

console.log(sum);
// Q4.  Use the reduce method to calculate product of all numbers in the Array.

let product =number.reduce((product, curr)=>{
    return product*curr;
});

console.log(product);
