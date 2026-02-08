var botonArea = document.querySelector(".botonArea");
var botonPerimetro = document.querySelector(".botonPerimetro");

botonArea.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector(".texto")

    texto.textContent = "Ingrese el radio del circulo para calcular el area";

})

botonPerimetro.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector(".texto");

    texto.textContent = "Ingrese el radio del circulo para calcular el perimetro"; 

})

var calcular = document.querySelector(".calcular");

calcular.addEventListener("click",function(event){
    event.preventDefault();
    

    var texto = document.querySelector(".texto");

    var textoArea = "Ingrese el radio del circulo para calcular el area";
    var textoPerimetro = "Ingrese el radio del circulo para calcular el perimetro";

    var input = document.querySelector(".numero").value;
    var resultado = document.querySelector(".resultado");

    if (texto.textContent == textoArea){

        var area = Math.PI * (input * input);

        var input =  document.querySelector(".numero").value;

        resultado.textContent = "= " + area;

        /*Explicaion cel calculo del Area*/
        
        var linea1 = document.querySelector(".linea1");

        linea1.textContent = "Para calcular el area del circulo hacemos uso de la siguiente formula:"

        var formula1 = document.querySelector(".formula1");

        formula1.textContent = "A = Pi.r^2"

        var linea2 = document.querySelector(".linea2");

        linea2.textContent = "Como primer paso necesitamos el valor del radio del circulo, en este caso el valor ingresado: r = " + input + ". Sustituimos los datos en la formula teniendo en cuenta que Pi tiene un valor unico que es igual a 3,1416..."

        var formula2 = document.querySelector(".formula2");

        formula2.textContent = formula1.textContent;

        var formula3 = document.querySelector(".formula3");

        formula3.textContent = "A = Pi." + input + "^2";

        var linea3 = document.querySelector(".linea3");

        linea3.textContent = "Como segundo paso realizamos las operaciones multiplicando el valor de Pi con el valor del radio (Pi * " + input + "). Como se muestra a continuacion:" 

        var formula4 = document.querySelector(".formula4");

        formula4.textContent = formula3.textContent;

        var formula5 = document.querySelector(".formula5");

        formula5.textContent = "A = " + (Math.PI * input) + " ^2";

        var linea4 = document.querySelector(".linea4");

        linea4.textContent = "Realizamos la operacion que nos quedo, en este caso una potencia de elevado al cuadrado. Recuerda que para elevar un numero al cuadrado, multiplicamos dos veces el mismo numero."

        var formula6 = document.querySelector(".formula6");

        formula6.textContent = formula5.textContent;

        var formula7 = document.querySelector(".formula7");

        formula7.textContent = "A = " + area + " ---> (" + (Math.PI * input) + " * " + (Math.PI * input) + ")" ;

        var linea5 = document.querySelector(".linea5");

        linea5.textContent = "Finalmente tenemos que el Area del Circulo es igual a " + area;


    }else if (texto.textContent == textoPerimetro){

        var perimetro = (2 * Math.PI) * (input * input);

        resultado.textContent = "= " + perimetro;

    }else if (texto.textContent == ""){

        alert("Por Favor elija la operacion que quiere Realizar");
    }
    
})