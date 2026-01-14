
//! event loop (interview)

//* synchronous single threaded
//!callstack =>
    //? web apis/libuv
   //? callback/task queue  
   /// 1. macrotask queue / 5task
   //  2.microtask queue /100
   //?event loop

    setTimeout(()=>{
        console.log("hello")
    },3000)

//1.timers 
//2.promise,nexttick

//! phases
//.synchronous
//1. timers -> setTimeOut/interval
//2.pending callbacks->system level callback ->tcp error
//3.prepare/idle phase -> nocejs internal use
//4.polling->i/o,http
//5.check  ->setImmediate call
//6.close-> close callbacks ->socket.on('close')
//? after complrting 6 before going to 1 does below one
//promise,process.nexttick()