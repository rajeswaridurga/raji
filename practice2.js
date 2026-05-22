let raji =["apple","banana","mango"]
raji.push("grapes");
console.log(raji);

let nagu=["blue barries","dragon",]
nagu.unshift("pine apple");
console.log(nagu);

let sai=["orange","sugarcane","promogranate","guava"]
sai.pop();
console.log(sai);

let lakshmi=["raji","nagu","sai",]
lakshmi.shift();
console.log(lakshmi);

let radheyshyam=["potato","tamoto","brinjal",]
radheyshyam.indexOf();
console.log(radheyshyam);

let radhakrishna=["potato","tomato"];
console.log(radhakrishna.length);

let numbers=[10,20,30];
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

let fruits=["apple","banana","mango",];
fruits.forEach((item,index) =>{
    console.log((index,item));
});

let nums=[1,2,3,];
let result=nums.map((item)=>{
    return item *2;
});
console.log(result);

let ages=[12,18,10,25,30];
console.log(ages.filter(list=>(list>=18)));