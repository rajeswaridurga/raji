console.log("STUDENT REGISTRATION FORM")
let raji=document.getElementById("btn");
function data(){
    raji.style.backgroundColor="darkblue";
    raji.style.color="white";
}
raji.addEventListener("mouseout",data);

let raji1=document.getElementById("btn1");
function data1(){
    raji1.style.backgroundColor="darkblue";
    raji1.style.color="white";
}
raji1.addEventListener("mouseover",data1);

let raji3=document.getAnimations("mouseover,btn2")
function data4(){
    raji3.style.backgroundColor="darkblue";
    raji3.style.color="white";
}
   // raji3.addEventListener("mouseover",data4);
    let bag=document.getElementById("three");
    let bag1=document.getElementById("book");
    let bag2=document.getElementById("msg");
function check(){
    let length=bag.value.length;
   // let length=15;
    bag2.innerHTML="chacters:"+length;
    if(length<4){
        bag1.innerHTML="Weak Password";
}
else if(length<8){

    bag1.innerHTML="Medium Password";
}
else if(length<15){
     bag1.innerHTML="Passoword";
}
else{
    bag1.innerHTML="Strong password";
}
}
function validatename(){
    let fname=document.getElementById("fname").value;
    if(fname.length==0){
        document.getElementById("error").innerHTML="*required";
    }
    else{
        document.getElementById("error").innerHTML="";
    }
}
  function checkEmail(){
    let email=document.getElementById("email").value;
    if(email.includes("@")){
        document.getElementById("msg3").innerHTML="";
    }
    else{
        document.getElementById("msg3").innerHTML="Invalid Email";
    }
  }
  let b=document.getElementById("btn_7");
  b.addEventListener("click",toggleBtn);
  function toggleBtn(){    
    document.body.classList.toggle("dark");
  }
function submitForm(){
let firstname=document.getElementById("fname").value;
let surname=document.getElementById("four").value;
let email=document.getElementById("email").value;
let password=document.getElementById("three").value;
if(firstname==""||surname==""|| email=="" || password==""){

    alert("please fill all details");
}
else{
    alert("form submitted successfully")
}
}
let news=document.getElementById("dot_1")
let firstname1=document.getElementById("fname").value;
let surname1=document.getElementById("four").value;
let email1=document.getElementById("email").value;
let password1=document.getElementById("three").value;
news.addEventListener("reset",reset);
function reset(){
if(firstname1!=""||surname1 !=""||email1 !=""|| password1 !=""){

    alert("all cleared");
}
else{
    alert("empty")
}
}
