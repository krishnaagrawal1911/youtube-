const jssuser={
    user_name : "krishna",
    last_logged_in:"monday",
    "fullname":'hitesh Choudhary',
    age:18,
};
//access
// console.log(jssuser.user_name);
// console.log(jssuser["user_name"]);
// console.log(jssuser["email"]);//undefined
// console.log(jssuser.fullname);
// console.log(jssuser["fullname"]);
// //change 
// jssuser.user_name="ram";
// //freeze 
// // Object.freeze(jssuser);
// jssuser.user_name="ram";
// console.log(jssuser.user_name);
// //is freeze
// console.log(Object.isFrozen(jssuser));
//delete 
// delete jssuser.user_name;
// //
// jssuser.gretting=function(){
//     console.log("hello world ");

// }
jssuser.gretting_Two=function(){
    console.log(`hello world my name is ${this.user_name}`);

}
// console.log(jssuser.gretting());
console.log(jssuser.gretting_Two());


// //

// const tinder=new Object();
// const tinder2={

// }
// tinder2.id=123388;
// tinder2.name="krishna agrawal";
// tinder2.isLoggedin=false;
// //nested objects 
// const regularuser={
//     email:"aakanshamathur@2007gmail.com",
//     fullname:{
//         first_name:"aakansha",
//         last_name:"Mathur",
//     }

// }

const obj1={1:"a",2:"b"};
const obj2={3:"c",4:"d"};
const obj6={4:"a",5:"c"};
// const obj3=Object.assign({},obj1,obj2,obj6);
// console.log(obj3);
// const obj4=Object.assign(obj1,obj2);//target , source 
// console.log(obj4);
const oobj1={...obj1,...obj2,...obj6};//spread opwartor same as array 
console.log(oobj1);

const users=[
    {
        id:"1",
        o_name:"krishna_agrawal_1911",
    }
]
//array of objects 