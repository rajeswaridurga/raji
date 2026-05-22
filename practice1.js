console.log("Hello COnsole")
function submit_data(){
let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;
    let email=document.getElementById("email").value; 
    let phone=document.getElementById("phone").value;
    let city=document.getElementById("address").value;
    console.log(username)
    console.log(password)
    console.log(email)
    console.log(phone)
    console.log(address)
    let success_msg=document.getElementById("success_msg");
    let header_con=document.getElementById("header_con");
    if(username==="raji"||password==="123"||gmail==="raji@gmail.com"||phone==="0987654321"||address==="pithapuram"){
        success_msg.innerHTML="you logged succefully";
        header_con.style.backgroundColor="aqua";
        success_msg.style.color="yellow";
    }
}