document.write("Hello World")
console.log("This is a statement")
console.warn("warning")
console.error("error")

//variable declaration
/*multiline comments*/
//let const var

let name1="Sivani"
console.log(name1)
let salary=10000
console.log(salary)
console.log(typeof(salary)) 
salary=75000
console.log(salary)

const pi=3.14
console.log(pi)
//cannot reasign a const value
/*pi=3.1418
console.log(pi)*/

var isValid=false
console.log(isValid)
var isValid=true
console.log(isValid)

let myAge
console.log(myAge)//undefined
console.log(10+20)
console.log(10-20)
console.log(10*20)
console.log(20/10)
console.log(20%10)
console.log(5**2)//exponent operator

let a=10
let b=5
let c
c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)
c=a++
console.log(c)
let d=++a
console.log(d)

//assignment op
let x=5
// x=x+5
x+=6
console.log(x)
let y=10
y*=2
console.log(y)

// logical operators or=||  and=&&  not=!
let flag1=true
let flag2=false
 console.log(flag1==flag2)//value comparison
 console.log(flag1===flag2)//value and type comparison
 console.log((flag1!=flag2)||(2>3))
 console.log((flag1!=flag2)&&(2>3))


 //conditional statements
 if(5>3){
    console.log("5 is greater than 3")
 }
 else if(5==3){
    console.log("5 is equal to 3")

 }
 else{
    console.log("5 is equal to 3")
 }
 let time=new Date().getHours()
 console.log(time)
 if(time<12){
    console.log("good morning")
 }
 else if(time<18)
 {
    console.log("good afternoon")
}
else{
    console.log("good night")
}


//loop statements 
let sum=0
for(let i=0;i<=10;i++)
{
    sum+=i
}
console.log(sum)


let n=5
let product=1
for(let i=1;i<=n;i++)
{
    product=product*i
}
console.log(product)


//reference types
//objects
let student={
    name:"Sachin",
    age:21,
    hobby:'football'
}
console.log(student)
console.log(student.name)
console.log(student.age)

const empcode={
    empname:"Harini",
    salary:50000,
    place:"kerala"
}
console.log(empcode)
console.log(empcode.salary)


//functions
function add(){
    let a=10
let b=5
let c
c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)
}
add()

function addnumbers(num1,num2){
    return num1+num2
}
let result=addnumbers(50,55)
console.log(result)
console.log(addnumbers(55,55))


//arrays
let seasons=["winter","summer","autumn","spring","rainy"]
console.log(seasons)
//console.log(seasons[3])
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}