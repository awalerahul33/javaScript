const name= "Rahul";
const repoCount =50;

//console.log(name+repoCount); //its comman concatenate method

console.log(`my anme is ${name} and count of repo is ${repoCount}`); // mostl we prefer this method - back tike

const myName = new String('Rahul'); //assign name as object of string
console.log(myName); 
console.log(myName[0]); //find character at index
console.log(myName.__proto__);
console.log(myName.length); //find the length of string
console.log(myName.toUpperCase()); //make string to capital latter
console.log(myName.charAt(0)); //find character at index
console.log(myName.indexOf('u'));//find index of word

//const newString =myName.substring(0,3); // same as slice
//console.log(newString);

const newString =myName.slice(0,3); //slice string using index references
console.log(newString);

const newString1 ="   Rahul -20 awale   ";
console.log(newString1.trim()); // clear white spaces from string
console.log(newString1.replace(' -20 ','_')); // replace any part of string with diff. stirng patch or word.
console.log(newString1.includes('Rahul')); //provide true or false o/p using valus matches with string or not

const myName1="My-name-is-Rahul";
console.log(myName1.split('-')); //convert string into array using separator and conditions.










