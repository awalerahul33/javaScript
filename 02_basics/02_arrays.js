const myArr = [1, 2, 3, 4, 5]; 
const myArr2 = [6, 7, 8, 9, 10];
//*********Concat************/
//const newArr2 = myArr.push(myArr2); //combine two arrays into one
//const newArr2 = myArr.concat(myArr2); //combine two arrays into one
//const newArr2 = [...myArr, ...myArr2]; //combine two arrays into one using spread operator
//console.log(newArr2);

//*********Map************/
//const newArr3 = myArr.map((element) => element * 2); //create a new array by multiplying each element by 2
//console.log(newArr3);

//******Filter************/
//const newArr4 = myArr.filter((element) => element > 3); //create a new array with elements greater than 3
//console.log(newArr4);

//*********Reduce************/
//const newArr5 = myArr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

//********Find************/
//const newArr6 = myArr.find((element) => element > 3); //find the first element greater than 3
//console.log(newArr6);

//*********flat************/
// let myArr1 = [1, 2, [3, 4], [5, 6, [7, 8]]];
// const newArr7 = myArr1.flat(Infinity); //create a new array with all sub-arrays concatenated
// console.log(newArr7);  //[1, 2, 3, 4, 5, 6, 7, 8]

//***********is Array************/
//const isMyArrArray = Array.isArray(myArr); //check if myArr is an array
//console.log(isMyArrArray); // true/false

//***************from***********/
// myArr1 = "Hello";
// const newArr8 = Array.from(myArr1); //create a new array from myArr1
// console.log(newArr8); //[ 'H', 'e', 'l', 'l', 'o' ]

//***************of *************/
s1='Rahul';
s2 ='Ramesh';
s3 ='Awale';
const newArr9 = Array.of(s1, s2, s3); //create a new array with the specified elements
console.log(newArr9); //[ 'Rahul', 'Ramesh', 'Awale' ]