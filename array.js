//let num1=10
//let num2=1
//has key in  index
let numbers = [1, 2, 3, 4,6];
//!read first element
const first_el = numbers[0];
console.log("first_el", first_el);
console.log(numbers[2]);

//!Adding new element
//arr.push() from end index
numbers.push(6, 67, 4);
console.log(numbers);
//push from start index
//array.unshift()
numbers.unshift(69);
console.log(numbers);

//remove element not only removes also returns and we can use as assign
//!from end
//!arr.pop()
let last_el=numbers.pop()
console.log("last_el", last_el);
console.log(numbers);

//! from first 
//array.shift()

//numbers.shift();
//console.log(numbers);

const fst_el=numbers.shift()
console.log("fst_el", fst_el);
console.log(numbers);
// access/read array from last arr.length-1
console.log(numbers.length);
console.log('last_el',numbers[numbers.length-1]);

//console.log(numbers[-1])
//!at ()
//arr.at[1]-> arr[1]
console.log(numbers.at(-1))
console.log(numbers.at(-2))
// tocheck existence of data
//arr.includes(value)-->boolean
console.log(numbers.includes(5))
console.log(numbers.includes(50))
//! indexof()
//arr.indexOf
console.log(numbers.indexOf(6))
console.log(numbers.indexOf(50))  // nonexistent so always -1

//!lastIndexOf()    (shows last elements even after repeatation)
numbers.lastIndexOf(5)
console.log(numbers.lastIndexOf(6))
//all are truthy not falsy (can ask in  interview)
//[]
//{}

//let obj={
 //   a:1
//}
//let obj1={
//a:1

//}
//let obj1=obj



//if({}){
  //  console.log('print')
//}

