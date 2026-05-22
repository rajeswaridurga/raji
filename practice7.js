let raji=document.getElementById("btn_on");
function data(){
let name=document.getElementById("one").innerHTML="hello hii";
console.log(name);  
    
}
raji.addEventListener("click",data);
let bag=document.getElementById("two");
function data1(){
let name=document.getElementById("three").innerHTML="how are you";
console.log(name);
}
bag.onclick=data1;
bag.addEventListener("keydown",data1);
raji.addEventListener("keyup",data);

 