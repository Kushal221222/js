
// // const add=(a,b)=>{
// //   console.log(a+b)
// //   return a+b

// // }

// // const func=async()=>{
// //     // return 10

// // }
// // console.log(func())

// //! async/await(syntatic sugar of promises )
// //! try catch
// const register=()=>{
//     return new Promise((resolve,reject)=>{
// let error=false;
// setTimeout(()=>{
//     if (error){
//         reject({message:"user registration error"})
//     }else{
//         resolve({email:"abx@gmail.com",password:123})
//     }
// },3000)
//     })
    
// }

// const loginUser=(data)=>{
//     return new Promise((resolve,reject)=>{
//         console.log(data);
//         let error=false
//         setTimeout(()=>{
//             if(error){
//                 reject({message:"user login error"})
//             } else{
//                 resolve({message:"login success",id:'123'})
//             }
//         },2000)
//     })
// }

// // register().then().
// console.log('start')
// const registerUser=async()=>{
//     try{ 
//     const res= await register()
//     console.log(res)
//     const loginRes=await loginUser(res)
//      console.log(loginRes)


// } catch(error){
//     console.log(error)
// }
// finally{
//     console.log('finally')
// }
// }
    
// registerUser()
// console.log('end')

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

// const fetchUser=async()=>{
//     try{
//     const res=await fetch('https://jsonplaceholder.typicode.com/users/1')
//     const data= await res.json()
//     console.log(data)
//     }catch(error){
//         console.log(error)
//     }
// }; 
// fetchUser()