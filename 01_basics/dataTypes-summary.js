// Primitives
// 7 types : String, Number, Boolean, null, undefined, Symbol, Bigint
let name="Rahul";
const score = 84;
let isLoggedIn= true;
let tempOut =null;
let age;

const userAccount1 = Symbol("12345")
const userAccount2 = Symbol("12345")

//console.log(userAccount1===userAccount2); // result should be false because Symbol provide diff output values even input are same

const bigNumber = 12455678899987665n;
//console.log(typeof bigNumber);

//Reference (Non Primitive)
//Array, Objects, Functions

const superHeros =["Shaktiman", "Hanuman","Krish"];

let myObj ={
    name: "Rahul",
    age: 27
}

const myFunction = function(){
    console.log("Hello World");
}


// **************** memories *****************
//Stack = Primitives --get copy of variable
//Heap = Reference (Non Primitive) -- get ref of original value