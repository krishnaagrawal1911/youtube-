const arr=["ram","hari","kjrish","kri"];
for (const el of arr) {
    // console.log(el);
}
const str="krishna";
for (const elem of str) {
    // console.log(elem);
}
//maps 

const map=new Map();
map.set(1,"India");
map.set(2,"bangla");
// console.log(map.get(1));
map.set(1,"america");
// console.log(map.get(1));
// // console.log(map);
// map.delete(1);
// for (const [key,value] of map) {
//     console.log(key);
//     console.log(value);
// }
//for of loop se object iterable nhi h

// const languages={
//     cpp:'c++',
//     js:"javascript",
//     r:"ruby",
//     py:"python",
// };
// for (const key in languages) {
    
//         console.log(key);
//     const element = languages[key];
//     console.log(element);
    
    
// }
//for in loop se key aata h
//for in object ke liye use karte h
// for in object ke liye iterable nhi h

// for of map,array ke liye use karte h
// for of object ke liye use nhi karte 

//for each loop 
// const lang=["py","js","cpp","rust","ruby","c","c#","java"];
// lang.forEach(function(item){
//     console.log(item);
// });
// const lang=["py","js","cpp","rust","ruby","c","c#","java"];
// lang.forEach((item)=>{
//     console.log(item);
// });
// lang.forEach((key,val,arr)=>{
//     console.log(key,val,arr);
// });
const lang=["py","js","cpp","rust","ruby","c","c#","java"];
const hh=lang.forEach((item)=>{
// console.log(item);
return item;
});
// console.log(hh);
// const my_nums=[1,2,3,,4,5,6,7];
// const new_nums=my_nums.filter((num)=>{
//     return num>4;

// // });
// console.log(new_nums);
// const new_nums=my_nums.filter((num)=>num>4);
// console.log(new_nums);


//

// console.log(hh);
const my_nums=[1,2,3,,4,5,6,7];
const ans=my_nums.map((num)=>num+19);
console.log(ans);
