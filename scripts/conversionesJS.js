/*Boton Grados Celsisus a Fahrenheit*/
var tipoDeConvercion = document.querySelector(".informacionConvertidor")

var gradosCelsiusAFahrenheit = document.querySelector(".gradosCelsius-Fahrenheit");

gradosCelsiusAFahrenheit.addEventListener("click",function(event){
    event.preventDefault();

    tipoDeConvercion.textContent = "Grados Celsius a Fahrenheit";
    
});

/*Boton Pulgadas a Centimetros */
var pulgadasACentimetros = document.querySelector(".pulgadas-Centimetros")

pulgadasACentimetros.addEventListener("click",function(event){
    event.preventDefault();

    tipoDeConvercion.textContent = "Pulgadas a Centimetros";

})

/*Boton Metros a Kilometros*/
var metrosAKilometros = document.querySelector(".metros-Kilometros");

metrosAKilometros.addEventListener("click",function(event){
    event.preventDefault();

    tipoDeConvercion.textContent = "Metros a Kilometros";

});

/*Boton Litros a Gramos*/
var litrosAGramos = document.querySelector(".litros-Gramos");

litrosAGramos.addEventListener("click",function(event){
    event.preventDefault();

    tipoDeConvercion.textContent = "Litros a Gramos";

});

/*Boton Milimetros a Centimetros*/
var milimetrosACentimetros = document.querySelector(".milimetros-Centimetros");

milimetrosACentimetros.addEventListener("click",function(event){
    event.preventDefault();


    var tipoDeConvercion = document.querySelector(".informacionConvertidor")

    tipoDeConvercion.textContent = "Milimetros a Centimetros";


});

/*Boton Libras a Kilogramos*/
var librasAKilogramos = document.querySelector(".libras-Kilogramos");

librasAKilogramos.addEventListener("click",function(event){
    event.preventDefault();

    var tipoDeConvercion = document.querySelector(".informacionConvertidor")

    tipoDeConvercion.textContent = "Libras a Kilogramos";

});

/*Boton--> FELCHAS PARA CAMBIAR EL SENTIDO DEL CONVERTIDOR*/
var tipoDeConvertidor = document.querySelector(".cambiarConvertidor");

tipoDeConvertidor.addEventListener("click",function(event){
    event.preventDefault();

    var tipoDeConvercion = document.querySelector(".informacionConvertidor")

    /*Boton Grados Celsisus a Fahrenheit*/
    if (tipoDeConvercion.textContent == "Grados Celsius a Fahrenheit"){

        tipoDeConvercion.textContent = "Fahrenheit a Grados celsius";

    }else if (tipoDeConvercion.textContent == "Fahrenheit a Grados celsius"){

        tipoDeConvercion.textContent = "Grados Celsius a Fahrenheit";

    }

    /*Boton Pulgadas a Centimetros */
    if(tipoDeConvercion.textContent == "Pulgadas a Centimetros"){

        tipoDeConvercion.textContent = "Centimetros a Pulgadas";

    }else if(tipoDeConvercion.textContent == "Centimetros a Pulgadas"){

        tipoDeConvercion.textContent = "Pulgadas a Centimetros";
    }

    /*Boton Metros a Kilometros*/
    if (tipoDeConvercion.textContent == "Metros a Kilometros"){

        tipoDeConvercion.textContent = "Kilometros a Metros";
         
    }else if (tipoDeConvercion.textContent == "Kilometros a Metros"){

        tipoDeConvercion.textContent = "Metros a Kilometros";
    }

    /*Boton Litros a Gramos*/
    if (tipoDeConvercion.textContent == "Litros a Gramos"){
        
        tipoDeConvercion.textContent = "Gramos a Litros";

    }else if (tipoDeConvercion.textContent == "Gramos a Litros"){

        tipoDeConvercion.textContent = "Litros a Gramos";

    }

    /*Boton Milimetros a Centimetros*/
    if (tipoDeConvercion.textContent == "Milimetros a Centimetros"){

        tipoDeConvercion.textContent = "Centimetros a Milimetros";

    }else if (tipoDeConvercion.textContent == "Centimetros a Milimetros"){

        tipoDeConvercion.textContent = "Milimetros a Centimetros";

    }

    /*Boton Libras a Kilogramos*/
    if (tipoDeConvercion.textContent == "Libras a Kilogramos"){

        tipoDeConvercion.textContent = "Kilogramos a Libras";

    }else if (tipoDeConvercion.textContent == "Kilogramos a Libras"){

        tipoDeConvercion.textContent = "Libras a Kilogramos";

    }

});

var convertidor = document.querySelector(".convertir");

convertidor.addEventListener("click",function(event){
    event.preventDefault(); 

    var tipoDeConvercion = document.querySelector(".informacionConvertidor")

    var valorAconvertir = document.querySelector(".datoAconvertir").value;

    var operacion = 0;
    
    var resultado = document.querySelector(".resultadoValor");

    /*Boton Grados Celsisus a Fahrenheit*/ 
    if (tipoDeConvercion.textContent == "Grados Celsius a Fahrenheit"){

        operacion = (valorAconvertir * 1.8) + 32;
      
        resultado.textContent = operacion + " °F";

    }else if (tipoDeConvercion.textContent == "Fahrenheit a Grados celsius"){

        operacion = (valorAconvertir - 32) / 1.8;;

        resultado.textContent = operacion + " °C";

    }
    
    /*Boton Pulgadas a Centimetros*/
    if(tipoDeConvercion.textContent == "Pulgadas a Centimetros"){

        operacion = valorAconvertir * 2.54;

        resultado.textContent = operacion + " cm";

    }else if(tipoDeConvercion.textContent == "Centimetros a Pulgadas"){

        operacion = valorAconvertir / 2.54;

        resultado.textContent = operacion + " in";
    }

    /*Boton Metros a Kilometros*/
    if (tipoDeConvercion.textContent == "Metros a Kilometros"){

        operacion = valorAconvertir * 0.001;

        resultado.textContent = operacion + " km"

    }else if(tipoDeConvercion.textContent == "Kilometros a Metros"){

        operacion = valorAconvertir / 0.001;

        resultado.textContent = operacion + " Mt"
    }

    /*Boton Litros a Gramos*/
    if (tipoDeConvercion.textContent == "Litros a Gramos"){

        operacion = valorAconvertir * 1000;

        resultado.textContent = operacion + " gm"

    }else if(tipoDeConvercion.textContent == "Gramos a Litros"){

        operacion = valorAconvertir / 1000;

        resultado.textContent = operacion + " ltr"
    }

    /*Boton Milimetros a Centimetros*/
    if (tipoDeConvercion.textContent == "Milimetros a Centimetros"){

        operacion = valorAconvertir * 0.1;

        resultado.textContent = operacion + " cm";

    }else if (tipoDeConvercion.textContent == "Centimetros a Milimetros"){

        operacion = valorAconvertir / 0.1;

        resultado.textContent = operacion + " mm";
    }

    /*Boton Libras a Kilogramos*/
    if (tipoDeConvercion.textContent == "Libras a Kilogramos"){

        operacion = valorAconvertir * 0.5;

        resultado.textContent = operacion + " k" 

    }else if (tipoDeConvercion.textContent == "Kilogramos a Libras"){

        operacion = valorAconvertir / 0.5;

        resultado.textContent = operacion + " lb";

    }

});
