//CAPTAR CLICK DE LOS BOTONES(1 2 3 4 5 6 7 8 9 0)

var num1 = document.querySelector(".num1")

num1.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "1"

});

var num2 = document.querySelector(".num2")

num2.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "2"

});

var num3 = document.querySelector(".num3")

num3.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "3"

});

var num4 = document.querySelector(".num4")

num4.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "4"

});

var num5 = document.querySelector(".num5")

num5.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "5"

});

var num6 = document.querySelector(".num6")

num6.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "6"

});

var num7 = document.querySelector(".num7")

num7.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "7"

});

var num8 = document.querySelector(".num8")

num8.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "8"

});

var num9 = document.querySelector(".num9")

num9.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "9"

});

var num0 = document.querySelector(".num0")

num0.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "0"

});


//CAPTAR CLICK DE LOS BOTONES OPERADORES (+ - X /)
var botonSuma = document.querySelector(".suma")

botonSuma.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "+"


});


var botonResta = document.querySelector(".resta")

botonResta.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "-"


});

var botonDivision = document.querySelector(".division")

botonDivision.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "/"


});

var botonMultiplicacion = document.querySelector(".multiplicacion")

botonMultiplicacion.addEventListener("click", function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "*"

});

var borrador = document.querySelector(".borrador")

borrador.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada")

    entrada.value = "";

});

var punto = document.querySelector(".punto")

punto.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada")

    entrada.value += ".";

})

//CAPTAR CLICK DE LOS BOTONES (OPERADORES: (,), sin,cos,tan)

var parentecisIzquierdo = document.querySelector(".parentesisIz");

parentecisIzquierdo.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "(";

});

var parentecisDerecho = document.querySelector(".parentesisDe");

parentecisDerecho.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += ")";

});

var raizCuadratica = document.querySelector(".raizCuadrada");

raizCuadratica.addEventListener("click",function(event){
    var entrada = document.querySelector(".operacionCalculada");
    entrada.value += "√("
})

var sin = document.querySelector(".sin");

sin.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "sin(";

})

var tan = document.querySelector(".tan")

tan.addEventListener("click",function(event){
    event.preventDefault();

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "tan(";
});

var cos = document.querySelector(".cos");

cos.addEventListener("click", function(event){

    var entrada = document.querySelector(".operacionCalculada");

    entrada.value += "cos(";
});

var igual = document.querySelector(".igual")

igual.addEventListener("click", function(event){
    event.preventDefault();


    var operacionIngresada = document.querySelector(".operacionCalculada");
    var operacionCalculada = document.querySelector(".numeroDeEntrada");
    
    
    var operacion = "";
    var claseDeOperadorSinCosTanRaiz = "";

    for (var i = 0;i < operacionIngresada.value.length; i++){

        if (operacionIngresada.value[i] == "√"){

            i = 2;
            claseDeOperadorSinCosTanRaiz = "√";
  
        }else if (operacionIngresada.value[i] == "s"){

            i = 3;
            claseDeOperadorSinCosTanRaiz = "sin";

        }else if (operacionIngresada.value[i] == "t"){

            i = 3;
            claseDeOperadorSinCosTanRaiz = "tan";

        }else if (operacionIngresada.value[i] == "c"){

            i = 3;
            claseDeOperadorSinCosTanRaiz = "cos";
        }

        operacion += operacionIngresada.value[i]
    }

    console.log(operacion)
    if (claseDeOperadorSinCosTanRaiz == "√"){

        operacionCalculada.value = operacionIngresada.value + ") =";
       
        operacion = eval(operacion);
        operacionIngresada.value = Math.sqrt(operacion);

    
    }else if (claseDeOperadorSinCosTanRaiz == "sin"){

        operacionCalculada.value = operacionIngresada.value + ") ="; 
        operacion += ")";
        operacion = eval(operacion)
        operacionIngresada.value = Math.sin(operacion);

        console.log("el numero ingresado por el usuario en la entrda de la calculadora es: " + operacion)
        
    }else if (claseDeOperadorSinCosTanRaiz == "tan"){

        operacionCalculada.value = operacionIngresada.value + ") =";
        operacion += ")";
        operacion = eval(operacion);
        operacionIngresada.value = Math.tan(operacion);
   
    }else if (claseDeOperadorSinCosTanRaiz == "cos"){

        operacionCalculada.value = operacionIngresada.value + ") =";
        operacion += ")";
        operacion = eval(operacion);
        operacionIngresada.value = Math.cos(operacion);
    
    }else{

        operacionCalculada.value = operacionIngresada.value + " = ";
        operacion = eval(operacion);
        operacionIngresada.value = operacion
        
    }
    console.log(operacion)
});

console.log(eval("5"))