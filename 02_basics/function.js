
// function greet() {
//     console.log("Hello, World!");
// }

// greet();
// const greet = function() {
//     console.log("Hello!");
// };

// greet();
// function multiply(a, b) { // Parameters
//     return a * b;
// }

// multiply(4, 5); // Arguments
// function greet(name = "Guest") {
//     console.log("Hello " + name);
// }

// greet();        // Hello Guest
// greet("Rahul"); // Hello Rahul

// ////this and arrow fn 
// const user={
//     user_nam:"krishna",
//     price:999,
//     welcomemessage:function(){
//         console.log(`helllo${this.user_nam},grateful to welcome you `);
//         console.log(this);
//     },

// }
// user.welcomemessage();
// user.user_nam="ram";
// user.welcomemessage();
// console.log(this);
// //this tells us about current context 
// //in browser console.log(this) prints windows while in node its open bracket 


//in  arrow fn  this inherit from surrounding scope thats why it print {} empty brackets
// in expresssion it uses whole 
const greet =()=> {
    let username="krishna";
    console.log(this.username);
    console.log(this);
};
greet();

const greet2 =function() {
    let username="krishna";
    console.log(this.username);
    console.log(this);
};
// greet2();

// IIFV
(function () {
    console.log("Hello World!");
})();