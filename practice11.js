

     //POST
     let user2={wish:"Hello satya",title:"Rajii"}
     let m6={
    method:"PATCH",
    headers:{"Content-Type":"application/json"},
     body:JSON.stringify(user2)
 }
 fetch("https://jsonplaceholder.typicode.com/posts/3",m6)
.then(res=>res.json())
 .then(data=> {console.log(data)})
 
//  //getmethod

let id_num=document.getElementById("id_num");
console.log(document.getElementById("id_num"))
    function d(){
    fetch("https://jsonplaceholder.typicode.com/users/")
    .then((response)=>response.json())
    .then((data)=>{
         console.log (data)
        id_num.textContent=data[0].name
      document.getElementById("result").innerHTML=data.name;})
    
}

//       //POST
let user1={title:"kkk",country:"india"}
    let m5={
method:"POST",
   Headers:{"Content-Type":"application/json"},
      body:JSON.stringify(user1)
  }
 fetch("https://jsonplaceholder.typicode.com/posts/",m5)
.then(res=>res.json())
 .then(data=> {console.log(data)})
 