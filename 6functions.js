// function is non primitive datatype

// {

// }
//
// function function_name (){
//     body
// }
//  function greet(){
//     console.log('hello world')
//  }
//  greet()

//  function add(){
//     console.log(2+2)

//  }
//  add()

//function with input

//   function add(){
//     console.log(2+2)

//  }
//  add()

//   function greet( user){
//     console.log('hello',user)
//  }
//  greet('shyam')

//function with input(interview)
//argument (actual value)
//parameter  (pass gareko argument lai define gareko pass gareko value ko parameter)
//  function add(a,b){
//   console.log(a+b)
//  }

//function add(a,b){
//     let sum =a+b
//console.log(a+b)
//     return sum
// }
//  const result= add(5,10)
//  console.log('result',result)
//  console.log(add(45,7))
// }

// function with default parameter
function add(a = 0, b = 0) {
  //let sum=a+b
  //return sum
  return a + b;
}
console.log(add(12));
console.log(add());

function greet(user = "guest") {
  console.log("hello", user);
}
greet();
greet("ram");

//!function declaration/named function
function diff(a, b) {
  return a - b;
}
diff(20, 3);

//!function expression/anonymous function(variable ma function store garney)

// let sum=10
const multiply = function (a = 1, b = 1) {
  return a * b;
};
console.log(multiply(10, 2));
console.log(multiply(10));

//!function define take age and find if he can vote or note:use switchcase,definition/expression

const Age = function (a) {
  if (a >= 18) {
    console.log("can vote");
  } else {
    console.log("cannot vote");
  }
};
Age(20);

// const div=function(a,b){
// return a/b

// }
// console.log(div(10,2))

//!arrow function
// const div=(a,b)=>{
//   const res=a/b
//   return a/b
// }
const div = (a, b) => a / b;

//check even number
// const even=(a)=>{
//   if(a%2===0){  // === for checking even becoz % gives reminder  when it is 0 then ===0
//     console.log('is even') // can do return true tooo
//   } else{
//     console.log('not even')  //return false
//   }
// }
// console.log(even(7))
//else can do this too =>// const even=isEven(23)
// console.log(even)

//Short form of above code

// const isEven=(num)=>num%2===0

// const even=isEven(23)
// console.log(even)

//!types of function(interview)
//callback function ( third function lai as a input function ma pass garney)

// const parent = (input) => {
//   console.log("parent function");
//   console.log(input);
//   input(10);
// };
// const children = (a) => {
//   console.log("children function", a);
//   //return 29
// };
// parent(children);

//anonymous function
//let x=20
//a(x)
//a(20)
// parent=((a)=>{
//     console.log('anonymous function',a)
//return 29
//    })
//HOF-> higher order function(as a output return garna panipauxa)(interview)

//1.takes function as arguent
//2.return  function output or both

// const hof=()=>{
//   console.log('outer function')
//   const func=(a)=>{
// console.log('inner function',a)
//   }
//   return func
// }
// const inner=hof()
// inner(100)

//!higherOrder (func)  return new func
const higherOrder = (input) => {
  console.log(higherOrder);
  console.log(input);

  const lowerOrder = (a) => {
    console.log(lowerOrder, a);
};
  return lowerOrder;
};
const input = higherOrder();
input();

//! function factory
// const  mult=function(factor){
//   return function(num){
//     let result=num*factor;
//     return result;
//   };
// };

// const mult=(factor)=>{
//   return(num)=>{
//     return num*factor;
//   }
// }
//shorter form of abov in arrow function
// const mult=(factor)=>(num)=>num*factor;

//multiply by 5
// const multiply_by_5=mult(5)

// console.log(multiply_by_5(10))
// console.log(multiply_by_5(5))

///multiply  by 10
// const multiply_by_10=mult(10);
// console.log(multiply_by_10(10))


