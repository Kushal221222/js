//sequential/interpreted/dynamic typed lang.
//console.log('Hello world')
var a=('Hello world')
a=56
//console.log(a)


let b='let'
b=45
//console.log(b)

const c=12

//c=56 //ressign
//console.log(c)
//variables


//*Datatypes(primitive)
//*String
let d='hello'    // both "" and '' can't go beyond on line
let e="hello world"
//template literal
let f=`${d} user  `
console.log(f)


//number
let num=12
let g=14.4

//Boolean
let bool=true
let h=false
//null (interview) intentionally
//let const var difference
let i=null
//Undefined(javascript default)
let j=undefined
const k=null
//console.log(k)

//Naming convention
//camel case 
let userFullName=''

//snake case(underscore)
let user_name=''
//pascal case(shouldstart with capital)
let Userfullname=''


//operators
//!Arithmetic (+,-,*/)%(modulus) ** (exponential) (2**4)
//operator overloading
console.log(2+2)
console.log('hello'+' world')

//!Assignment (->,=,+=,-=)
let l=2+2
l=l+10//In short below
l+=10// l=l+10
let m=30
l+=m //* l=l+m

//!Comparison(> <> <= => == !=,!==) output always in true or false

console.log(l>m)// l=10 m=10 -> False
console.log(l=>m)// l=10 m=10 ->True

let x=10 
let y="10"
console.log('==',x==y)//only value check(applies type coercing)

console.log('===',x===y)// checks datatype also  strictly

//!Logical && || !
let n=true
let o=true
console.log(n&&o) // both should be true
console.log(n||o) // one among each should be true
//ternary (?:)


// typeof operator

console.log(typeof o ==='string')
//-->000
//---.001
//--> 0x00
console.log(typeof null)//--> object

//type conversion ,type coercion

let z='10'
console.log(Number(z))
console.log(parseInt(z))
console.log(parseFloat(z))
console.log(Boolean(z))
//understand type and use ==== always 
//coercion
console.log(122+'rs')


console.log(12 =='12')//type coercion applied

console.log(12==='12')//x

//!truthy and falsy values
//! '' ,null undefined ,0 -0 ,NaN->falsy values(can ask in interview)
//if (true){

//}
console.log(Boolean(''))
console.log(Boolean(null))
console.log(Boolean(0))

//non primitive
//object
//aarray
//function

const user= {
name:'ram',
address:{
    city:'ktm',
    street:123

}
}
const user1={
    name:'abc',

}
//! optional chaining(?)

//  const user_city=user.address.user_city
//  const user_street=user.address.user_street
//  const user1_street=user1?.address?.user_street

//  if(user1){
//     if(user1.address){
//         if(user1.address.street){
//             user1_street=user1.adddress.street
//         }
//     }
//  }
console.log(user1_street,user_street)


// ! nullish operator(??)
 const user1_street=user1?.address?.user_street ?? "address not found";
  const user_street=user?.address?.user_street ?? "address not found";
 console.log(user1_street);


