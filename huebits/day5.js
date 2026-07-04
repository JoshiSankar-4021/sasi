console.log("joshi")
//console.log(joshi)

console.log(45)

console.log(false)

//let var const
 const a = 10;
 console.log(a)
// a=20;

{
    const b=20;
    console.log(20);
}
//console.log(b)

{
    var c=30;
    console.log(c)
}
console.log(c)

let d=40;
console.log(d)

d="JOSHI"
console.log(d)

d=26
console.log(d)

d=5.7
console.log(d)

d=true
console.log(d)

var e=50;
console.log(e)

e="joshi"
console.log(e)

e=5.7
console.log(e)

e=false
console.log(e)

console.log("==========do while loop===========")
let i=0;

do{
    console.log(i);
    i++;
}while(i<=5)

console.log("==========do while loop condition check===========")

let j=5;
//checking while or do-while
do{
    console.log(j);//5
    j++;//6
}while(j<5)//6<5 false

console.log("==========ARRAY===========")

//array declaration
let arr=[10,"joshi",true,45.50,50];
console.log(arr);

for(let x of arr){//10 
    console.log(x);//10
    // 1st--->10
    // 2nd--->joshi
    //3rd--->true
    //4th--->45.50
    //5th--->50
}

console.log("==========Object===========")
let obj={
    "key":"value",
    "name":"joshi",
    "age":26,
    "city":"pune"
}

for(let x in obj){
    console.log(x);//key
    console.log(x+":"+obj[x]);//key:value
}

var arrobj=[{"name":"joshi","age":26},{"name":"suresh","age":25}]

