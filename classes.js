// const employee ={
//   calTax() {
//     console.log("tax rate is 10%");
//   }
// };

// const karanArjun ={
//   salary: 50000,
// };

// const karanArjun1 ={
//     salary: 50000,
//   };

//   const karanArjun2 ={
//     salary: 50000,
//   };

//   const karanArjun3 ={
//     salary: 50000,
//   };

//   karanArjun.__proto__ =employee;
//   karanArjun1.__proto__ =employee;
//   karanArjun2.__proto__ =employee;
//   karanArjun3.__proto__ =employee;


//Class

// class RollsRoyal{

//    constructor(brand){
//     console.log("New Object is created");
//     this.brand=brand;
//    }
//    start(){
//     console.log("Start");
//    }

//    stop(){
//     console.log("Stop");
//    }

  //  setBrand(brand){
  //   this.brand =brand;
  //  }
// }

// let Phantom =new RollsRoyal("Phantom");
// Phantom.setBrand("Phantom");
// let Ghost =new RollsRoyal();
// Ghost.setBrand("Ghost");
// let Spectre =new RollsRoyal();
// let Cullinan =new RollsRoyal();




// Inheritence

class Parent{
  hello(){
    console.log("hello");
  }
}

class Child extends Parent{}

let obj =new Child();



class Person{

  constructor(name){
    this.species ="homo sapiens";
    this.name =name;
  }

  eat(){
    console.log("eat");
  }
  sleep(){
    console.log("sleep");
  }
  work(){
    console.log("Do nothing");
  }
}


class Engineer extends Person{
constructor(name){
  super(name); // to invoke parent class constructor
  // this.branch=branch;
}
  work(){
    super.eat();
    console.log("solvee problems, build something");
  }
}


class Doctor extends Person{

  work(){
    console.log("treat patients");
  }
}

let sahil =new Engineer("Sahil");
let pearl =new Doctor();

let DATA ="secret information";

class User{
  constructor(name,email){
    this.name =name;
    this.email=email;
  }

  viewData(){
     console.log("data = ", DATA);
  }
}

let student1 =new User("sahil","sahil@email.com");
let student2 =new User("pearl","pearl@email.com");

class Admin extends User{
  constructor(name, email){
    super(name,email);
  }
  editData(){
    DATA = "some new information";
  }
}

let student3 =new Admin("admin","admin.@email.com");


// Error Handling
let a =5;
let b=7;
console.log("a= ", a);
console.log("b = ", b);
console.log("a + b = ", a+b);
try{
  console.log("a + c = ", a+c); // error
}catch(err){
 console.log(err);
}
// console.log("a + b = ", a+c); // error
console.log("a * b = ", a*b);
console.log("a / b = ", a/b);
console.log("a % b = ", a%b);
