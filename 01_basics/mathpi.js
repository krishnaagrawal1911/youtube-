const obj={
my_name:"krishna",
chai :true,
}
// console.log(obj);
// console.log(Object.getOwnPropertyDescriptor(obj,"my_name"));
// Object.defineProperty(obj,"my_name",{
//     Writable:false,
//     enumerable:false,
//     configurable:false
// })
console.log(Object.getOwnPropertyDescriptor(obj,"my_name"));
for (let [key,value] of Object.entries(obj)) {
    console.log(`${key}: ${value}`);   
}