const arr=["krishna","aman","pranjal"];
const arr2=["agrawal","prajapati","choudhary"];
// arr.push(arr2);
// console.log(arr);
// console.log(arr2);
// console.log(arr[3]);
// console.log(arr[3][2]);
// const arr3=arr.concat(arr2);// concat returns a new array without modifying already existing array 
// console.log(arr3);
//spread opearator 
// const new_array=[...arr,...arr2];
// console.log(new_array);
// const new2_array=[[1,2,3,4,],1,2,[1,[2,3],3],6,5];
// const flatted_array=new2_array.flat(Infinity);
// console.log(flatted_array);
// console.log(Array.isArray("hitesh"));
console.log(Array.from("hitesh"));

console.log(Array.from({name:"hitesh"}));//empty array 
let score1=100;
let score2=200
let score3=300;
const new_array=Array.of(score1,score2,score3);
console.log(new_array);