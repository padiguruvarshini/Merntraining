// // global and block scope
// let a=10
// {
//  a=20
// }
// console.log(a)
// // primitive(pass by value)
// let c=5
// let d=c
// d=10
// console.log(c)
// //non-primitive(pass by reference)
// let o1={
//     name:'AS',
//     age:22
// }
// let o2=o1
// o2.name='xyz';
// console.log(o1.name)

// function mul(a,b){
// return a*b;}
// function square(n){
// return mul(n,n);
// }
// function print(n){
// console.log(square(n))}
// function main(){
// print(3)
// }
// main()

// if(9){
//     console.log('true')
// }
// else{
//     console.log('false')
// }
// console.log(5+'5')//concatenation
// console.log(5-'5')//arithmetic operation
// console.log(5=='5');//checks the value
// console.log(5==='5');//checks the datatype
// let arr=[1,'new',2,'3']//in js, the array can store different data type of elements
// console.log(arr)
// let a=4
// if(a%2==0){
//     console.log('even')
// }
// else{
//     console.log('odd')
// }
let d=18
console.log(d%2==0?'Even':'Odd')
let a=5,b=6
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a=b)
console.log(a+=b)
console.log(a-=b)
console.log(a*=b)
console.log(a/=b)
console.log(a==b)
console.log(a===b)
console.log(a!=b)
console.log(a!==b)
console.log(a&&b)
console.log(a||b)
console.log(!b)

let n=[1,2,3,4,5,6,7,8,9]
for(let index of n){
    console.log(index);
}
let o={name:'guru',age:24,place:'skht'}
for(let index in o){
    console.log(index);
}

let obj={
    name:'abc',state:{city:'asd'},age:22
}
console.log(obj?.state?.city);

7       