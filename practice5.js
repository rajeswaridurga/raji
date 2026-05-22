let a=Math.random();
console.log(a);
let b=a*1000
console.log(b)
console.log(Math.ceil(b));
console.log(Math.floor(b));
let nam=document.createElement('h1');
nam.textContent="hi good morning";
console.log(nam);
document.body.appendChild(nam);
let data=document.createElement('p');
data.textContent="javascript number methods";
console.log(data);
let c=document.getElementById("one_on");
c.appendChild(data);
let p=document.body;
let d=document.getElementById("two");
p.removeChild(d);
let head=document.getElementById("pen");
head.classList.add("red");
console.log(head);
let header_one=document.getElementById("dot");
header_one.classList.remove("hello");
console.log(header_one);