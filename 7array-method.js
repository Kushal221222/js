
//{},[]

const numbers=[23,34,56,78,2,3]
//! forEach method (for loop)
//syntax:array.forEach(callback) (/doesn't return us anything )

// const callback=(value,index,array)=>{
//     console.log('for each callback',value,index,array)
// }
// numbers.forEach(callback);

//const res=numbers.forEach(callback)  (anonymous function )
// numbers.forEach((value,i,arr)=>{
//     console.log('for each callback',value,i,arr)
// })

//!transformation
//* map
// //? arr.map(callback)
//  const doubled=numbers.map((value,index)=>{
//     // return value*2
//      return '*'
// })
// console.log(doubled)
// console.log(numbers)

//!filter
//? arr.filter(callback)
// const odd_numbers =numbers.filter((value)=>{
//     if(value % 2 !==0){
//         return value;
//     }
// });
 // in one line of above code
//const odd_numbers =numbers.filter((value)=>value%2 !==0);
// >10
//const greaterthan_10 =numbers.filter((value)=>value>10);
// console.log(greaterthan_10)

//!reduce  
//* arr.reduce(callback,initial_value);

//  const sum=numbers.reduce((acc,value)=>{
//   return( acc=acc+value);
// },0);
// console.log(sum)

//! Searching
//  const less_than_5=numbers.findIndex((value)=>value<5)   wrng 
// const less_than_1000=numbers.findLastIndex((value)=>value>1000)  wrng
//  console.log(less_than_5)

const val=numbers.find((value)=>value<5)
const last_val=numbers.findLast((value)=>value<5)
console.log(val)
console.log(last_val)

//
numbers.reverse // reverses array 
console.log(numbers.reverse())

//*splice (add delete/add single ,multiply element)   modifies original array

const res=numbers.splice(1,0,56,34,57,8)
 console.log(numbers,res)



 //!sort
 const users=['shyam','gita','sita']
 users.sort()
 console.log(users)

 numbers.sort((a,b)=>{
    return b-a
 })
console.log(numbers)


