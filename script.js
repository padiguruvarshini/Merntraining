// global and block scope
let a=10
{
 a=20
}
console.log(a)
// primitive(pass by value)
let c=5
let d=c
d=10
console.log(c)
//non-primitive(pass by reference)
let o1={
    name:'AS',
    age:22
}
let o2=o1
o2.name='xyz';
console.log(o1.name)

function mul(a,b){
return a*b;}
function square(n){
return mul(n,n);
}
function print(n){
console.log(square(n))}
function main(){
print(3)
}
main()

if(9){
    console.log('true')
}
else{
    console.log('false')
}
console.log(5+'5')//concatenation
console.log(5-'5')//arithmetic operation
console.log(5=='5');//checks the value
console.log(5==='5');//checks the datatype
let arr=[1,'new',2,'3']//in js, the array can store different data type of elements
console.log(arr)