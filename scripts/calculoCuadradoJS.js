var area = document.querySelector(".botonArea");

area.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");
    texto.textContent = "Necesito que ingreses una medida del Cuadrado para calcular el Area";
    texto.className = "border";
});

var perimetro = document.querySelector(".botonPerimetro");

perimetro.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");
    texto.textContent = "Necesito que ingreses una medida del Cuadrado para calcular el Perimetro";
    texto.className = "border";

    
})

function datosExplicacionArea (input,area){

    var datos = {

        linea1 : "Para Calcular el Area del cuadrado usamos la formula : ",
        formula1 : "A = a ²",
        linea2 : "Usamos el valor de uno de los lados del cuadrado, en este caso el valor Ingresado " + input + ". Sustituimos los datos en la Formula como se muestra a continuación  : ",
        formula2 : "A = a ²",
        formula3 : "A = " + input + " ²",
        linea3 : "Realizamos la operacion correspondiente, en este caso elevamos el valor " + input + " al cuadrado  : ",
        formula4 : "A = " + input + " ²",
        flecha : "⟶" ,
        explicacionFormula4 :  "Elevamos al cuadrado ( " + input + " x " + input + " )",   
        formula5 : "A = " + area,
        explicacionFormula5 : "Realizamos la operacion",
        linea4 : "El Area del cuadrado es = " + area
    }

    return datos;
}

function datosExplicacionPerimetro (input,perimetro){
    
    var datos = {

        linea1 : "Para calcular el Perimetro del cuadrado Realizamos la suma del valor de todos sus lados. Como se muestra a Continuación :",
        formula1 : "P = a + a + a + a ",
        linea2 : "Sustituimos los datos, en este caso el valor ingresado " + input + ". Como se muestra a Continuación : ",
        formula2 : "P = a + a + a + a ",
        formula3 : "P = " + input + " + " + input + " + " + input + " + " + input,
        linea3 : "Sumamos los valores que tenemos. O también podemos multiplicar el valor ingresado por 4, ya que sus valores son iguales :  ",
        formula4 : "P = " + input + " x 4",
        flecha : "⟶",
        explicacionFormula4 :  "Realizamos la multiplicacion ( " + input + " x 4 )",
        formula5 : "A = " + perimetro,
        explicacionFormula5 : "Realizamos la operacion",
        linea4 : "El Perimetro del cuadrado es = " + perimetro

    }
    
    return datos;
}

/*Boton CALCULAR */
var calculo = document.querySelector(".calcular")

calculo.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");
    var textoArea = "Necesito que ingreses una medida del Cuadrado para calcular el Area";
    var textoPerimetro = "Necesito que ingreses una medida del Cuadrado para calcular el Perimetro";
    var input = document.querySelector(".numero").value;
    var linea1 = document.querySelector(".linea1");
    var resultado = document.querySelector(".resultado");

    var area = areaCuadrado(input);
    var perimetro = perimetroCuadrado(input);
    var datosA = datosExplicacionArea(input, area);
    var datosP = datosExplicacionPerimetro(input, perimetro);

    if (input > 0 ){
        
        if (texto.textContent == textoArea && linea1.textContent == "Ingrese algún valor para calcular."){

            /*Hallando el Area*/
            var labe = document.querySelector("label")
            labe.textContent = "Ingrese un numero";
            resultado.textContent = "A = " + area;

            var textoInformativoExplicacion = document.querySelector(".textoInformativoDeExplicacion");
            textoInformativoExplicacion.textContent = "Recuerda siempre leer la Explicación .";

            linea1.textContent = datosA.linea1;

            CrearEtiquetasPHTMl(".explicacion","formula1",datosA.formula1);
            CrearEtiquetasPHTMl(".explicacion","linea2", datosA.linea2);
            CrearEtiquetasPHTMl(".explicacion","formula2", datosA.formula2);
            CrearEtiquetasPHTMl(".explicacion","formula3", datosA.formula3);
            CrearEtiquetasPHTMl(".explicacion","linea3", datosA.linea3);

            /*Etiqueda DIV FORMULA4*/
            CrearEtiquetasDIVHTML("divFormula4");
            CrearEtiquetasPHTMl(".divFormula4","formula4", datosA.formula4);
            CrearEtiquetasPHTMl(".divFormula4","flecha1", datosA.flecha);
            CrearEtiquetasPHTMl(".divFormula4","explicacionFormula4", datosA.explicacionFormula4);

            /*Etiqueta DIV FROMULA5 */
            CrearEtiquetasDIVHTML("divFormula5");
            CrearEtiquetasPHTMl(".divFormula5","formula5", datosA.formula5);
            CrearEtiquetasPHTMl(".divFormula5","flecha2", datosA.flecha);
            CrearEtiquetasPHTMl(".divFormula5","explicacionFormula5", datosA.explicacionFormula5);
            
            CrearEtiquetasPHTMl(".explicacion","linea4", datosA.linea4);

            
        }else if (linea1.textContent == "Para Calcular el Area del cuadrado usamos la formula : " && texto.textContent == textoArea){

            resultado.textContent = "A = " + area;
    
            opcion2ExplicacionAreayPerimetro(".formula3", datosA.formula3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosA.formula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosA.formula5);
            opcion2ExplicacionAreayPerimetro(".linea2", datosA.linea2);
            opcion2ExplicacionAreayPerimetro(".linea3", datosA.linea3);
            opcion2ExplicacionAreayPerimetro(".linea4", datosA.linea4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosA.explicacionFormula4);

        } 
        
        if (texto.textContent == textoPerimetro && linea1.textContent == "Ingrese algún valor para calcular."){

            resultado.textContent = "P = " + perimetro;

            var textoInformativoExplicacion = document.querySelector(".textoInformativoDeExplicacion");
            textoInformativoExplicacion.textContent = "Recuerda siempre leer la Explicación .";

            linea1.textContent = datosP.linea1;

            CrearEtiquetasPHTMl(".explicacion","formula1", datosP.formula1);
            CrearEtiquetasPHTMl(".explicacion","linea2", datosP.linea2);
            CrearEtiquetasPHTMl(".explicacion","formula2", datosP.formula2);
            CrearEtiquetasPHTMl(".explicacion","formula3", datosP.formula3);
            CrearEtiquetasPHTMl(".explicacion","linea3", datosP.linea3);

            /*Etiqueda DIV FORMULA4*/
            CrearEtiquetasDIVHTML("divFormula4");
            CrearEtiquetasPHTMl(".divFormula4","formula4", datosP.formula4);
            CrearEtiquetasPHTMl(".divFormula4","flecha1", datosP.flecha);
            CrearEtiquetasPHTMl(".divFormula4","explicacionFormula4", datosP.explicacionFormula4);

            /*Etiqueta DIV FROMULA5 */
            CrearEtiquetasDIVHTML("divFormula5");
            CrearEtiquetasPHTMl(".divFormula5","formula5", datosP.formula5);
            CrearEtiquetasPHTMl(".divFormula5","flecha2", datosP.flecha);
            CrearEtiquetasPHTMl(".divFormula5","explicacionFormula5", datosP.explicacionFormula5);

            CrearEtiquetasPHTMl(".explicacion","linea4", datosP.linea4);

        }else if (linea1.textContent == "Para calcular el Perimetro del cuadrado Realizamos la suma del valor de todos sus lados. Como se muestra a Continuación :" && texto.textContent  == textoPerimetro){

            resultado.textContent = "P = " + perimetro;

            opcion2ExplicacionAreayPerimetro(".linea2", datosP.linea2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosP.formula3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosP.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosP.explicacionFormula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosP.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4", datosP.linea4);
       
        }

        if (linea1.textContent == "Para Calcular el Area del cuadrado usamos la formula : " && texto.textContent == textoPerimetro){

            resultado.textContent = "P = " + perimetro;

            linea1.textContent = datosP.linea1;

            opcion2ExplicacionAreayPerimetro(".formula1", datosP.formula1);        
            opcion2ExplicacionAreayPerimetro(".linea2", datosP.linea2);
            opcion2ExplicacionAreayPerimetro(".formula2", datosP.formula2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosP.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3", datosP.linea3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosP.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosP.explicacionFormula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosP.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4", datosP.linea4);

        }else if (linea1.textContent == "Para calcular el Perimetro del cuadrado Realizamos la suma del valor de todos sus lados. Como se muestra a Continuación :" && texto.textContent == textoArea){

            resultado.textContent = "A = " + area;

            linea1.textContent = datosA.linea1;

            opcion2ExplicacionAreayPerimetro(".formula1", datosA.formula1);            
            opcion2ExplicacionAreayPerimetro(".linea2", datosA.linea2);
            opcion2ExplicacionAreayPerimetro(".formula2", datosA.formula2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosA.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3", datosA.linea3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosA.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosA.explicacionFormula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosA.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4", datosA.linea4);

        }  
    }
  
    if ( linea1.textContent == "Ingrese algún valor para calcular." && input > 0 ){

        var claseDeError3 = "noHaElegidoQueOperacionRealizar";       
        errorDeInputVacio(claseDeError3)

    }else if (input == ""){

        var claseDeError1 = "inputVacio";
        errorDeInputVacio(claseDeError1);

    }else if (input < 0){

        var claseDeError2 = "valormenorquecero";
        errorDeInputVacio(claseDeError2)

    }else if (texto.textContent == "Por favor Ingrese un Valor" || texto.textContent == "No se permiten valores negativos" ){

        var claseDeError4 = "no ha elegido que operacion realizar2";
        errorDeInputVacio(claseDeError4)

    }else{
        var sinError = "noHayErrores"
        errorDeInputVacio(sinError)
    }
});

/*FUNCIONES*/

function errorDeInputVacio (claseDeError){

    var texto = document.querySelector("#texto");
    var input = document.querySelector(".numero")

    var error = "Hola";

    if ( claseDeError  == "inputVacio"){

        texto.textContent = "Por favor Ingrese un Valor";
        texto.className = "colorInformativoTexto"    
        error =  "error";

    }else if (claseDeError == "valormenorquecero"){

        texto.textContent = "No se permiten valores negativos";
        texto.className = "colorInformativoTexto"
        error=  "error";

    }else if (claseDeError == "noHaElegidoQueOperacionRealizar" || claseDeError == "no ha elegido que operacion realizar2"){

        texto.textContent = "Por favor elige que calculo vaz a Realizar ."
        texto.className = "colorInformativoTexto"      
        error =  "error";
    
    }else if (claseDeError == "noHayErrores"){

        input.setAttribute("style", "border:2px solid #004aad;")
    }

    if (error == "error") {

        input.setAttribute("style", "border:2px solid #E74C3C;");

    } 
    
}

function perimetroCuadrado (valorInput){

    var perimetro = valorInput * 4;
    return perimetro;
}

function areaCuadrado (valorInput){

    var area = valorInput * valorInput;
    return area;
}

