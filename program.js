// Crear un objeto JS a partir de un objeto del DOM


miBotonsi=document.getElementById("myButtonsi");

miBotonsi.addEventListener("click",demo);

function demo(){
    alert("SIIII")
}

miBotonno=document.getElementById("myButtonno");

miBotonno.addEventListener("mouseenter",()=>{
    miBotonno.style.opacity="0"
})


miBotonno.addEventListener("mouseleave",()=>{
    miBotonno.style.opacity="100"
})


miBoton=document.getElementById("myButton");

miBoton.addEventListener("click",demo);

function demo(){
    alert("boton oprimido")
}
    


// Función Callback: Una función que se pasa como parametro
// de otra función

miDivision=document.getElementById("div1");

console.log("Hola Mundo");

    for (i = 1; i <= 10; i++) {
    console.log(i);
}

console.log(miDivision.textContent)

for (i=0; i<1000; i++){
    miDivision.textContent
}

miDivision2=document.getElementById("div2");

miDivision.textContent="Esto lo coloco desde el codigo fuente"
miDivision2.textContent="No le creo"

