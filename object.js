//!object(stores  multiple data in key value pair)
//{}
// new keyword==>new

//const new_obj=new object ()
//object literal-->{}
//const obj={}


const person={
    name:'kushal',
    age:67

}
//*only specific property(accesing)

console.log(person.age)
//Whole property
console.log(person)

//(accesing) properties
//accessing methods
//!dot notation
//!bracket notation
let person_name=person.name
console.log(person.name)
console.log(person_name)
//!bracket notation
console.log(person['name'])

console.log(person.email)//undefined

let key ='name'
console.log(person.key)//undefined
console.log(person[key])//alice

//? modify
//person.age=12
//console.log(person)

//person['name']='Ram'
//console.log(person)

//Adding field(new property)
person.email='ram.gupta@gmail.com'
console.log(person)

//Deleting
delete person.name
console.log(person)

//parse by reference and parse by values

let x='hello'
//x->hello
//x=''

let y=x
x=48
console.log(x,y)

let obj=person
person.password=2344
console.log(person,obj)








let user={
    name:'Bob',
    email:'bob@gmail.com',
    greet(){    // object method
        console.log('hello')
    },
    address:{
        country:'nepal',
        city:'butwal'
    }
}
user.greet()
console.log(user.greet())

//console.log(user.address.city)
console.log(user['address']['city'])

//practice about object and array
// function is too datatype


