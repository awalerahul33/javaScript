const myArr=[1, 2, 3, 4, 5]; //array should be any data type, it can be string, number, boolean, object, etc.

//console.log(myArr);

//*********************Mehthos******************/
//myArr.push(6); //add an element to the end of the array
//myArr.pop(); //remove the last element from the array
//myArr.shift(); //remove the first element from the array
//myArr.unshift(0); //add an element to the beginning of the array
//console.log(myArr.includes(3)); //check if an element is in the array
//const newArr = myArr.join(); //join all elements of the array into a string

//*********Slice and Splice************/
//const newArr1 =myArr.splice(2, 1); //remove an element from the array at index 2
const newArr1 = myArr.slice(1, 3); //create a new array from the original array from index 1 to 3 (not including 3)
console.log(myArr);
console.log(newArr1);

