let pages1 = document.querySelector(".pages1");
let pages2 = document.querySelector(".pages2");
let dropdown1 = document.querySelector(".dropDown");
let dropdown2 = document.querySelector(".dropDown2");
let burgerMenu = document.querySelector(".burgerMenu");
let bars = document.querySelector(".fa-bars");
let header = document.querySelector("header");
let search1 = document.querySelectorAll(".fa-magnifying-glass")[0];
let search2 = document.querySelectorAll(".fa-magnifying-glass")[1];
let searching = document.querySelector(".searching");
let searching2 = document.querySelector(".searching2");
let input1 = document.querySelector(".input1");
let x = document.querySelector(".x");
let x2 = document.querySelector(".x2");
let LocalMemiry = localStorage.getItem("gece");

console.log(searching);



// let main=document.querySelector("main");
// let header=document.querySelector("header");


console.log(search2);

search1.addEventListener("click", () => {

    if (searching.style.display != "flex") {

        searching.style.display = "flex";
        search1.style.display = "none";



    }
})
search2.addEventListener("click", () => {

    if (searching2.style.display != "flex") {

        searching2.style.display = "flex";
        search2.style.display = "none";
       



    }
})



x.addEventListener("click", () => {


        if (searching.style.display != "none") {
    
            searching.style.display = "none";
            search1.style.display = "flex";
    
    
    
        }
 
    
})
x2.addEventListener("click", () => {


        if (searching2.style.display != "none") {
    
            searching2.style.display = "none";
            search2.style.display = "flex";
    
    
    
        }
 
    
})



if (LocalMemiry){
    document.body.style.backgroundColor = "black";
    input1.checked = true;
    header.style.color="white";


}else  {
    document.body.style.backgroundColor = "";
    input1.checked = false;
    header.style.color = "";

}



input1.addEventListener("change",()=>{
     
    if (input1.checked){
        document.body.style.backgroundColor="black";
        header.style.color = "white";

        localStorage.setItem("gece", "gunduz");

        // header.style.backgroundColor="black";
           
    }else{
        document.body.style.backgroundColor ="";
        header.style.color = "";

        localStorage.removeItem("gece");


    }
})





console.log(pages2);


pages1.addEventListener("click", () => {
    
    if (dropdown1.style.display != "flex") {



            dropdown1.style.display = "flex";

     

    } else if (dropdown1.style.display != "none"){

        dropdown1.style.display = "none";

    }




})

bars.addEventListener("click", () => {
    
    if (burgerMenu.style.display != "flex") {



        burgerMenu.style.display = "flex";

     

    } else if (burgerMenu.style.display != "none"){

        burgerMenu.style.display = "none";

    }




})
pages2.addEventListener("click", () => {
    
    if (dropdown2.style.display != "flex") {



        dropdown2.style.display = "flex";
        burgerMenu.style.transform = "translate(0%, 30%) "


     

    } else if (dropdown2.style.display != "none"){

        dropdown2.style.display = "none";
        burgerMenu.style.transform = "translate(0%, 50%) "

    }




})



