
//visiblity of variable 

//!scope
//let const var
//!Global scope
var global_var='global_let'
let global_let='global_let'
const global_const='global_const'

console.log('global',global_let,global_const,global_var)
//!block scope

if(true){
var block_var='block_let'
let block_let='block_let'
const block_const='block_const'
console.log('block',block_let,block_const,block_var)
    //console.log('block',global_let,global_const,global_var)
}
//!function scope
function scope(){
    var function_var='function_var';
    let function_let='function_let';
    const function_const='function_const'
    //console.log('function',global_let,global_const,global_var)
} 
let function_let='function_let';
scope();
console.log('global', function_let)//
//let,const=>block scope    (interview)
//var =>function scope

//  function a(){
//     //function scope
//     if(true){
//         // block scope
//         var x=20
//         console.log(x)
//         x=40
//     }
//     console.log(x)  
//  }
//  a()

//!lexical scope

function a(){
let x=20;
console.log('function a',x)
function b(){
let y=10
console.log('function b',x)
function c(){
let z=12;
console.log('function c',x)
}

c()
    }
 b()
}
a()
//!Scope chaining (looks at own if doesnt finds goes towards parent and upto global )
//! module scope


