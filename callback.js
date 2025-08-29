// function hello(){
//     console.log("Hello");
// }

// setTimeout(hello,2000);  -> here time taken as milli second


// Asynchronous

// console.log("one");
// console.log("two");
// setTimeout(()=>{
//     console.log("Fly");
// }, 4000);

// console.log("three");
// console.log("four");

//CallBack
//Synchronous

// function sum(a,b){
//     console.log(a+b);
// }

// function calc(a,b,sumCallback){
//     sumCallback(a,b);
// }

// calc(2,6,sum);

// calc(2,4,(a,b)=>{
//     console.log(a+b);
// })

// Callbacks Hell

// function getData(dataId, getNextData){
//     setTimeout(()=>{
//          console.log("data ", dataId);
//          if(getNextData){
//             getNextData();
//          }
//     }, 2000)
// }

// getData(1,()=>{
//     console.log("getting data2 ....");
//     getData(2, ()=>{
//     console.log("getting data3 ....");
//         getData(3,()=>{
//     console.log("getting data4 ....");
//             getData(4);
//         });
//     });
// });

// Promises
// let promise =new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     // resolve("success");
//      reject("Some error");
// })


// function getData(dataId, getNextData){
//     return new Promise((reslove, reject) =>{
//         setTimeout(()=> {
//             console.log("data ", dataId);
//             reslove("success");
//             if(getNextData){
//                 getNextData();
//             }
//         },5000)
//     });
// }


// const getPromise = () => {
//     return new Promise((reslove, reject) => {
//         console.log("I am a promise");
//         // reject("network error");
//         reslove("success");
//     });
// };

// let promise =getPromise();

// promise.then((res)=>{
//     console.log("promise fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("rejected", err);
// });

// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1");
//             resolve("success");
//         }, 4000);
//     });
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("success");
//         }, 4000);
//     });
// }

// console.log("fetching data1 ....");
// let p1 = asyncFunc1();
// p1.then((res) => {
//     console.log("fetching data2 ....");
//     let p2 = asyncFunc2();
//     p2.then((res) => {});
// });



// chain promise

function getData(dataId, getNextData){
    return new Promise((reslove, reject) =>{
        setTimeout(()=> {
            console.log("data ", dataId);
            reslove("success");
            if(getNextData){
                getNextData();
            }
        },3000)
    });
}

// getData(1).then((res)=>{
//     return getData(2);
// }).then((res)=>{
//     console.log(res);
// });

// getData(1).then((res)=>{
//     return getData(2);
// }).then(()=>{
//    return getData(3);
// }).then((res)=>{
//     console.log(res);
// })



// Async-Await
function api() {
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("weather data");
            resolve(200);
        },2000);
    });
}

async function getWeatherData() {
    await api();// 1st
    await api();// 2nd
}


async function getAllData(){
    await getData(1);
    await getData(2);
    await getData(3);
}

// IIFE: immediatly invoked function expression


//1 one time use
(async function (){
    await getData(1);
    await getData(2);
    await getData(3);
}) ();

//2 