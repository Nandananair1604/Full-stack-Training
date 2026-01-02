/*console.log("Hello World")
alert("iam Gokul")
document.writeln("welcome to kurukanmoola")*/

/*const pi=3.14
console.log(typeof(pi))
console.log(pi)
var Gokul /* for assigning*/
/*Gokul="Anand"
let profession="Hacker"
profession="cloud hacking"
console.log(profession)
console.log(2**5)
let a=2
a+=3
console.log(a)
let b=10
b*=5
console.log(b)
let flag1=true
let flag2=false
console.log(flag1||flag2)//or
console.log(flag1&&flag2)//and
console.log(!flag1)//not

console.log(flag1 == flag2)
let c=10
let d="10"
console.log(c==d) 
console.log(c===d) //value and type comparison
console.log(c>d)
console.log((flag1 !=flag2)||(2==3))
let x=20
let y=10
if(x>y)
{
console.log (`${x} is greater than ${y}`)
}
else
{
   console.log (`${y} is greater than ${x}`) 
}


let time =new Date().getHours()
console.log(time)
if(time<12)
{
    console.log("good morning")
}
else if(time<18)
{
    console.log("good afternonnn")
}
else
{console.log("good night")}

//LOOPING
let sum = 0
for(let i=0;i<=10;i++)
{
    if(i%2==0)
    sum+=i
   
}
 console.log(sum)


 let seassons=['winter','summer','rainy','autumn']
 console.log(seassons)
 console.log(seassons.length)
 console.log(seassons[1])
 for(let i=0;i<seassons.length;i++)
 {
    console.log(seassons[i])
 }


 //ffunction
 /*function sumofeven(n)
 {
    let sum = 0
for(let i=0;i<=n;i++)
{
    if(i%2==0)
    sum+=i
   
}
 //console.log(sum)
 return sum
 }
 const m = sumofeven(20)
 console.log(m)
 */

 /*
 function eligible(k)
 {
  if(k>=18)
  {
    return "eligible"
  }
  else{
    return "not"
  }
 }
 const vote=eligible(11)
 console.log(vote)
 //array of objects
 const employee=[
    {name:"Gokul",age:20},
    {name:"Nandana",age:21}
 ]
 /*employee.forEach(display)
 employee.forEach(display){
    console.log(val.name)
 }*/
 
 /*let numbers=[10,20,30,40,50]
 numbers.forEach(addition)
 function addition(l)
 {
    console.log(l+5)
 }

 const adds=(p,s)=> p+s
 console.log(adds(6,4))

 const sumofeven=(n)=>  {
    let summ = 0
for(let i=0;i<=n;i++)
{
    if(i%2==0)
    summ+=i  
}
  return summ
 }
//const m =
 
 console.log(sumofeven(20))

 const display=(val)=>
 {
    console.log(val.name)
 }
 employee.forEach(display)*/
 
 //const x = document.getElementsByClassName("intro");
 //document.getElementById("demo").innerHTML='the first paragraph (index 0) with class = "intro" is:'+x[0].innerHTML;
 const output =document.querySelector("#output")
 output.textContent="Hellooo Gokullll"
 function displayDate(){
    document.getElementById("demo").innerHTML=Date()
 }