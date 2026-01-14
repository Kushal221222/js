//closure (built on lexical scope concept)

//memory creation phase/context creation phase
//a:undefined
//x:<empty>
//add:empty


//execution phase
//a:10
//x:10
//add:(a,b)=>{}

// console.log(a) //undefined

// var a=10
// console.log(a) //10

// let x=10
// console.log(x) //10

// const add=(a,b)=>{
//     return a+b
// }
//  let sum=add(12,4)
//  console.log(sum)
//  add(23,12)

//add execution context
//memory creation phase
//y:undefined
//z:undefined

//execution
//y:12
//z:32 


// const count=()=>{
//     let i=0;

// return()=>{
//  console.log(i)
//  i++;
// }
// }
// const counter=count()// closure
// counter()
// counter()
// const counter1=count()
// counter()


// const  counter=(count)=>{
//     let i=count;
// return
// {
//     increment:()=>{
//         console.log(++i)
//     },
//       decrement:()=>{
//         console.log(--i)
//     },
//        reset:()=>{
//         i=count
//         console.log(i)
//     }
// }
// }

//!function factories
//? bank acc ,acc_name,initial_balance
//deposit
//withdraw
//balance_inq  //show the balance
//get_details  user name and balance 

const bank_acc=(name,initial_balance)=>{
let acc_name=name;
let balance=initial_balance;


return { 
    withdraw:(amount)=>{
        if(amount >balance){
            console.log('insufficient balance')
            return
        }
if (amount<=0){
    console.log('amount must be greater than 0')
    return
}
balance=balance-amount
console.log(` Hello ${acc_name},Rs. ${amount} deducted from your account.New balance is:RS.${balance}`)
    },
    deposit:(amount)=>{
        balance=balance+amount

    },
    balance_inq:
}
}
const bibek=bank_acc('Bibek',12000)
const hari=bank_acc('hari',1200)
bibek.withdraw(1000)
bibek.withdraw(10000)

