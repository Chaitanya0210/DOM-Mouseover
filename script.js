let B=document.querySelector(".B");
let A=document.querySelector(".A");

B.addEventListener("mouseover",()=>{
    A.style.backgroundColor="red";
});

B.addEventListener("mouseout",()=>{
    A.style.backgroundColor="yellow";    
});