let mydate=new Date();
console.log(mydate);
console.log(mydate.toString());
console.log(mydate.toLocaleString());
let my_date=new Date(2023,10,1);
console.log(my_date);
console.log(my_date.toLocaleString());
let my_new_Date=new Date("2023-1-11");
console.log(my_new_Date.toLocaleString());//mm-dd-yy
console.log(my_date.getDate());
console.log(my_date.getDay());
console.log(my_date.getFullYear());

//time stamps 
let my_time=Date.now();//current time in ms from 1 jan 1970 
console.log(my_time);
console.log(my_date.getTime());
console.log(Date.now())//milli seconds 
//1 sec=1000 ms 
console.log(Math.floor(Date.now()/1000));//seconds 