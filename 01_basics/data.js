//primitive 
//(call by value )
// 7 types 
//string , Number , Boolean , Null, undefined , Symbol,BigInt 
 
//js is  dynamic 

//reference//nonprimitive 

//array , objects , Functions 

let s1 = Symbol("id");
let s2 = Symbol("id");

console.log(s1);
console.log(s2);
console.log(s1 === s2);

const  big_Number=277373783989398222332322323232n
 //arrays , objects , functionns 
//array 
 const heroes =["shaktiman", "krishna", "babalu "];
 //object 
 {
    Name:"krishnaAgrawal";
    AGe:18;
    Gender:"male";
 }
 //function 
 const myFunction=function(){
    console.log("krishna");
 }
 // null is an object 
 console.log(typeof myFunction );
  console.log(typeof s1 );
