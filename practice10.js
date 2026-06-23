document.getElementById("btn").
addEventListener("click",
    function(event){
        console.log("button clicked");
        event.stopPropagation();
    }, true);
document.getElementById("parent").
addEventListener("click",
    function(){
        console.log("parent div clicked",);
    },true);
    //hoisting
     var a=10
     console.log(a);

     //switch case
     let day=2;
     switch(day){
        case 1:
        console.log("monday");
        break;
        case 2:
            console.log("tuesday");
            break;
     }
     //queryselector
     document.querySelector("selector");
     let elements=document.querySelector(".demo");
     console.log(elements.textContent);

     //queryselectorall
     let elements1=document.querySelectorAll(".demo");
     elements1.forEach(item => {
        console.log(item.textContent);
     });

     //getelementsbytagname
     document.getElementsByTagName("p")
     let para=document.getElementsByTagName("p");
     console.log(para[0]);

     //getelementbyclassname
     document.getElementsByClassName("demo");
     let data=document.getElementsByClassName("demo");
     console.log(data.length);

     //destructing
     const arr=["raji",21,"student"];
     const [name,age,role]=arr;
     console.log(name);
     console.log(age);
     console.log(role);
     
     //object destructing
     const user={
        names:"raji",
        ages:"21",
        citys:"pithapuram"
     };
     const{names,ages,citys}=user;
     console.log(names);
     console.log(ages);
     console.log(citys);

     //array reduce method
      let arrs=[10,20,30];
     let sum1=arrs.reduce((acc,item)=>{
        return acc+item
     },0);
     console.log(sum1);

     //find even numbers
     let arrs1=[1,2,3,4,5,6];
     let even=arrs1.reduce((raji,items)=>{
        if(items%2===0){
            raji.push(items);
        }
        return raji;
     },[]);
     console.log(even);

     //while loop
     let i=1;
     while(i<=5){
        console.log(i);
        i++;
     }

     //do while loop
     let d=1;
     do{
        console.log(d);
        d++;
     }while(d<=5);
     while(false){
        console.log("hello");
     }

    //rest operator
    function display(...numbers){
        console.log(numbers);
    }
    display(1,2,3,4,5);

    //spread operator
    let arr2=[1,2,3];
    let arr3=[...arr2,4,5];
    console.log(arr3);

    //call
    let person={name:"rajii"};
    function greet(citysss){
        console.log(`hello${this.name}${citysss}`);
    }
    greet.call(person,"kakinada");

    //apply
    let persons={names:"rajiiii"};
    function greets(city6,country){
        console.log(`hii${this.names}${city6},${country}`);
    }
    greets.apply(persons,["kkd","india"]);

    //bind
    let bag={name8:"durga"};
    function greets1(city8){
        console.log(`hello${this.name8}${city8}`);
    }
    let boundFn=greets1.bind(bag,"peddapuram");
    boundFn();



    
