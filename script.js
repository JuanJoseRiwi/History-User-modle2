const text= document.getElementById("update");
const btn=document.getElementById("btn");
const image= document.getElementById("imag1");
const image2=document.getElementById("imag2");
const image3=document.getElementById("imag3");
const btn1=document.getElementById("btn1");

btn.addEventListener("click",()=>{
    text.innerHTML = "<p>Bienvenido a mi repositorio</p>";
    text.classList.add("activejs");
    
});

btn1.addEventListener("click", ()=>{
    image.src="../Image/cat1.png";
    image2.src="../Image/cat2.png";
    image3.src="../Image/cat3.png";

});
