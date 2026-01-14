// //! promise(object, represents the eventual completion or failure task)
// //creating promise
// //* states of promise(interview)
//  //pending 
//  //fulfilled
//  //rejected
// const promise = new Promise((resolve,reject)=>{
//  let rejected=false
//     setTimeout(()=>{
//        // console.log('promise')
//        if(rejected){
//         reject({message:'promise error'})
//        } else{
//         resolve({message:'promise resolved'})
//        }
        
//     },2000)

// })
// //let loading
// console.log(promise)
// //promise handling
// promise.then((data)=>{

// }).catch((error)=>{
//   console.log("catch")
//   console.log('error')
// }).finally(()=>{
//     console.log('finally')
// })
// console.log('end')

const register=()=>{
    return new Promise((resolve,reject)=>{
let error=false;
setTimeout(()=>{
    if (error){
        reject({message:"user registration error"})
    }else{
        resolve({email:"abx@gmail.com",password:123})
    }
},3000)
    })
    
}

//const promise=register()
const loginUser=(data)=>{
    return new Promise((resolve,reject)=>{
        console.log(data);
        let error=false
        setTimeout(()=>{
            if(error){
                reject({message:"user login error"})
            } else{
                resolve({message:"login success",id:'123'})
            }
        },2000)
    })
}

// register()
// .then((data)={
//     console.log(data)


// }).catch((error)=>{
//     console.log(error)
// });
// loginUser().then((data)=>{
//     console.log(data)
// }).catch((error)={
//     console.log(error)
// })
//! promise chaining
// register().then((data)=>{
//     console.log(data);
//    return  loginUser(data)
// })
// .then((logindata)=>{
//  console.log(logindata)
//  // return getprofile()
// })
// .catch((error)=>{
//     console.log(error)
// })

//! fetch()
// fetch('https://jsonplaceholder.typicode.com/users/1')
// .then((res)=>{
//     return res.json();

// })
// .then((data)=>{
//     console.log(data)
// })
// .catch((err)=>{
//     console.log(err)
// })
// .finally(()=>{
//     console.log('finally')
// })

// console.log("end")

