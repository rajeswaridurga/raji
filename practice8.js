console.log("hello skill hub")
let raji=document.getElementById("one");
let name=document.getElementById("two");
function data(){
     name.innerHTML=raji.value;
    console.log(raji.value);
}
raji.addEventListener("input",data);
raji.addEventListener("focus",data);
raji.addEventListener("blur",data);
raji.addEventListener("change",data);


let raji1=document.getElementById("btn");
function data1(){
    raji1.style.backgroundColor="red";
    raji1.style.color="yellow";
}
  raji1.addEventListener("mouseout",data1);
    
    let raji3=document.getElementById("btn1");
function data2(){
    raji3.style.backgroundColor="green";
    raji3.style.color="white";
    
}
  raji3.addEventListener("mouseover",data2);

  let date=new Date();
  console.log(date.getFullYear());
  let date1=new Date();
  console.log(date.getMonth()+1);
  let date2=new Date();
  console.log(date.getDate());
  let date3=new Date();
  console.log(date.getHours());
  let date4=new Date();
  console.log(date.getMinutes());
  let date5=new Date();
  console.log(date.getSeconds());
  let time=new Date();
  console.log(time.toLocaleTimeString());
  let today=new Date();
  console.log(today.toLocaleDateString());