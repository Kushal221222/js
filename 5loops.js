
//control statements (can ask in interview about difference)
//!loops
//!While

//  let i=0;
// while(i<=10){
//     console.log( 'while',i)
//     i++;

// }

// //!do while(executes once anyhow)
// do{
//     console.log( 'do while', i);
//     i++

//} while(i<=10);

// //!for loop
// for(let i=0;i<=10;i++){
//     console.log(i)
// }

// for(let i=10;i>=0;i--){
//     console.log(i)
// }

let user={
    name:'ram',
    email:'ramarao@gmail.com',
    password:2344
}

 let arr=[34,56,77,44]
// //!for in (object ko lagi ,that are key value pair)
// for(key in user){
//     console.log(key,':',user[key])
// }
//  for (i in arr){
//     console.log(i,':',arr[i])
//  }
//!for of(array loop ,iterables)
// for(value of arr){
//     console.log(value)
// }

// for(value of 'user'){
//     console.log(value)
// }

//! conversion of object to array
// let obj_values=Object.values(user)
// console.log(obj_values)
// //keys only
// console.log(Object.keys(user))

// let entries=Object.entries(user)
// console.log(entries)
// console.log( Object. FromEntries(entries))


//String conversion
let x='hello'
console.log(x.split(''))
console.log(x.at(0))
console.log(x.toLocalUpperCase())
console.log(x.endsWith('0'))
console.log(x.padStart(3,'0'))
console.log(x.replace('l','k'))
console.log(x)
console.log(x.trim())
