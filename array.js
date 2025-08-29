let marks =[97, 82,94, 87,89];

// console.log(marks);
// console.log(marks.length);
// console.log(marks[2]);

let sum=0;
for(let i=0;i<marks.length;i++){
//    console.log(marks[i]);
sum += marks[i];
}

let avg =sum/marks.length;

console.log(avg);
// for(let score of marks){
//     console.log(score);
//  }

//  for(let score in marks){
//     console.log(score);
//  }

let items =[250, 645,300, 900,50];

for(let i=0;i<items.length;i++){
   let off =items[i]/10;
   items[i]=items[i]-off;
}
console.log(items);

//Arrays methods

items.push(542); // add to end
console.log(items);
let delete_item = items.pop();

let str = items.toString();
console.log(str);

let marvel =[123,75,986, 87];

let concat_array = items.concat(marvel);

items.unshift(324); // add from start
console.log(items);
items.shift();  // delete from start

// Slice(): returns a piece of the array
//  slice(startIdx, endIdx);

// Splice(): change original Array(add, remove, replace)
//  splice(startIdx, delCount, new El1... )


let companies =["Bloomberg", "Microsoft","Uber","Google","IBM", "Netflix"];

companies.shift();
companies.splice(1,1,"Ola");
companies.push("Amazon");

