"use strict";
const score=400;
const new_score= new Number(score);
console.log(new_score);
const new_string =toString(new_score);
console.log(new_string.length);
console.log(new_score.toFixed(2));
console.log(new_score.toPrecision(2));
// console.log(new_score.to(2));
//random 
console.log(Math.random());
console.log((Math.random()*10)+1);;
const min=10;
const max=20;
console.log(Math.floor(Math.random()*(max-min+1))+min);