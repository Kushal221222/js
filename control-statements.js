
//! control flow(which order code executes)
console.log('start')
//!control statements

//if (normal flow)
if(true){
    console.log('processing')
}
//*conditional statements
//if (condition based  flow)
if(false){
    console.log('processing')
}



// let print=true
// if(print){
//     console.log('processing')
// }
// console.log('end')

// //if_else
// if(print){
//     console.log('if block')
// }
// else{
//     console.log('print is false')
// }
// console.log('end');
// //if-else if-else
    //syntax:
// let age=20
// if(age>60){
//     console.log('Senior')
// }else if(age<60&&age>=18){
//   console.log('adult')
// } else{
//     console.log('minor')
// }


//! Switch-case
// switch(expr){

// }
// case 1:{
//     
// }case 2:{

// }
// default{

// }

let day =1
switch(day){
    case 1:{
        console.log('sunday')
        break;
    } case 2:{
        console.log('monday')
    } case 3 :{
        console.log('Tuesday')
    } default:{
        console.log('enter day between 1-3)')

    }
}


// let day='sunday'
// sat/sun->weekend
// rest work day

let day1 ='monday'

switch(day1){
    case 'sunday':{
        console.log('Weekend')
       break;
    } 
    case 'saturday':{
        console.log('Weekend')
         break;
    } case 'monday' :{
        console.log('Workday')
         break;
    } case 'tuesday' :{
        console.log('Workday')
         break;
    }
    case 'wednesday' :{
        console.log('Workday')
         break;
        }
        case 'thursday' :{
        console.log('Workday')
         break;
        }
        case 'friday' :{
        console.log('workday')
         break;
        }
    default:{
         console.log('invalid day')


    }
}


//Deducing above code
let day2 ='monday'

switch(day2){
    case 'sunday':
    case 'saturday':{
        console.log('Weekend')
       break;
    } 
    case 'saturday':{
        console.log('Weekend')
         break;
    } case 'monday' :
    case 'tuesday':
    case 'wednesday':
    case 'thursday':
    case 'friday':{
        console.log('Workday')
         break;
            
    } default:{
         console.log('invalid day')


    }
}

//loops
