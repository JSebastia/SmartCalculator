var area = document.querySelector(".botonArea");

var perimetro = document.querySelector(".botonPerimetro");

area.addEventListener("click", function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");

    texto.textContent = "Ingrese el valor del lado a y lado b del Rectangulo para calcular el area"
    texto.className = "border";
})

perimetro.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");

    texto.textContent = "Ingrese el valor del lado a y lado b del Rectangulo para calcular el perimetro"
    texto.className = "border";
})

function datosExplicacionArea (inputLadoa,inputLadob,area){

    var datos = {

        linea1 : "Para calcular el area del Rectangulo multiplicamos lado por lado; es decir :",
        formula1 : "A = a x b",
        linea2 : "Seleccionamos los datos. En este caso los datos Ingresados lado a = " + inputLadoa + " y lado b = " + inputLadob + " :",
        formula2 : "A = a x b",
        formula3 : "A = " + inputLadoa + " x " + inputLadob,
        linea3 : "Realizamos la operacion Correspondiente :",
        formula4 : "A = " + inputLadoa + " x " + inputLadob,
        flecha : "⟶",
        explicacionFormula4 : "Realizamos la multiplicacion (" + inputLadoa + " x " + inputLadob + ")",
        formula5 : "A = " + area,
        explicacionFormula5 : "Realizamos la operacion",
        linea4 : "El area del Rectangulo es = " + area

    }

    return datos;
}

function datosExplicacionPerimetro (inputLadoa,inputLadob,perimetro){

    var datos = {

        linea1 : "Para calcular el Perimetro de Rectangulo sumamos el valor de todos sus lados.",
        formula1 : "P = a + a + b + b",
        linea2 : "Seleccionamos los datos. En este caso los valores ingresados lado a = " + inputLadoa + " y lado b = " + inputLadob + ". Recuerda que el Rectangulo tiene dos pares de lados iguales.",
        formula2 : "P = a + a + b + b",
        formula3 : "P = " + inputLadoa + " + " + inputLadoa + " + " + inputLadob + " + " + inputLadob,
        linea3 : "Realizamos la operacion correspondiente :",
        formula4 : "P = " + inputLadoa + " + " + inputLadoa + " + " + inputLadob + " + " + inputLadob,
        flecha : "⟶",
        explicacionFormula4 : "Sumamos los valores (" + inputLadoa + " + " + inputLadoa + " + " + inputLadob + " + " + inputLadob + ")",
        formula5 : "P = " + perimetro,
        explicacionFormula5 : "Realizamos la operacion",
        linea4 : "El perimetro del rectangulo es = " + perimetro


    }

    return datos;
}



var botonCalcular = document.querySelector(".calcular");

botonCalcular.addEventListener("click",function(event){
    event.preventDefault();

    var textoInformativo = document.querySelector("#texto");
    var textoInformativoArea = "Ingrese el valor del lado a y lado b del Rectangulo para calcular el area";
    var textoInformativoPerimetro = "Ingrese el valor del lado a y lado b del Rectangulo para calcular el perimetro";
    var inputLadoa = document.querySelector(".inputLadoa").value;
    var inputLadob = document.querySelector(".inputLadob").value;
    var resultado = document.querySelector(".resultado");
    var linea1 = document.querySelector(".linea1");

    var area = areaRectangulo(inputLadoa,inputLadob);
    var perimetro = perimetroRectangulo(inputLadoa,inputLadob);
    
    var datosArea = datosExplicacionArea(inputLadoa,inputLadob,area);
    var datosPerimetro = datosExplicacionPerimetro(inputLadoa,inputLadob,perimetro);

    var inputsMayoresQueCero = false;

    if (inputLadoa  > 0 && inputLadob > 0){

        inputsMayoresQueCero = true;

        if ( textoInformativo.textContent == textoInformativoArea && linea1.textContent == "Ingrese algun valor para calcular"){

            resultado.textContent = "A = " +  area;

            linea1.textContent = datosArea.linea1;

            CrearEtiquetasPHTMl( ".explicacion","formula1", datosArea.formula1);
            CrearEtiquetasPHTMl(".explicacion","linea2",  datosArea.linea2);
            CrearEtiquetasPHTMl( ".explicacion","formula2", datosArea.formula2);
            CrearEtiquetasPHTMl( ".explicacion","formula3", datosArea.formula3);
            CrearEtiquetasPHTMl( ".explicacion","linea3", datosArea.linea3);

            CrearEtiquetasDIVHTML("divFormula4");
            CrearEtiquetasPHTMl(".divFormula4", "formula4", datosArea.formula4);
            CrearEtiquetasPHTMl(".divFormula4", "flecha1", datosArea.flecha);
            CrearEtiquetasPHTMl(".divFormula4", "explicacionFormula4", datosArea.explicacionFormula4);

            CrearEtiquetasDIVHTML("divFormula5");
            CrearEtiquetasPHTMl(".divFormula5", "formula5", datosArea.formula5);
            CrearEtiquetasPHTMl(".divFormula5", "flecha2", datosArea.flecha);
            CrearEtiquetasPHTMl(".divFormula5", "explicacionFormula5", datosArea.explicacionFormula5);

            CrearEtiquetasPHTMl(".explicacion","linea4", datosArea.linea4);
            


        }else if (linea1.textContent == datosArea.linea1 && textoInformativo.textContent == textoInformativoArea){

            resultado.textContent = "A = " + area;

            opcion2ExplicacionAreayPerimetro(".linea2", datosArea.linea2);
            opcion2ExplicacionAreayPerimetro(".formula3",datosArea.formula3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosArea.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosArea.explicacionFormula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosArea.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4",datosArea.linea4);

        }

        if ( textoInformativo.textContent == textoInformativoPerimetro && linea1.textContent == "Ingrese algun valor para calcular"){

            resultado.textContent = "P = " + perimetro;

            linea1.textContent = datosPerimetro.linea1;

            CrearEtiquetasPHTMl(".explicacion", "formula1", datosPerimetro.formula1);
            CrearEtiquetasPHTMl(".explicacion", "linea2", datosPerimetro.linea2);
            CrearEtiquetasPHTMl(".explicacion", "formula2", datosPerimetro.formula2);
            CrearEtiquetasPHTMl(".explicacion", "formula3", datosPerimetro.formula3);
            CrearEtiquetasPHTMl(".explicacion", "linea3", datosPerimetro.linea3);
            
            CrearEtiquetasDIVHTML("divFormula4");
            CrearEtiquetasPHTMl(".divFormula4", "formula4", datosPerimetro.formula4);
            CrearEtiquetasPHTMl(".divFormula4", "flecha", datosPerimetro.flecha);
            CrearEtiquetasPHTMl(".divFormula4", "explicacionFormula4", datosPerimetro.explicacionFormula4);

            CrearEtiquetasDIVHTML("divFormula5");
            CrearEtiquetasPHTMl(".divFormula5", "formula5", datosPerimetro.formula5);
            CrearEtiquetasPHTMl(".divFormula5", "flecha", datosPerimetro.flecha);
            CrearEtiquetasPHTMl(".divFormula5", "explicacionFormula5", datosPerimetro.explicacionFormula5);

            CrearEtiquetasPHTMl(".explicacion", "linea4", datosPerimetro.linea4);

        }else if (linea1.textContent == datosPerimetro.linea1 && textoInformativo.textContent == textoInformativoPerimetro){

            resultado.textContent = "P = " + perimetro;

            opcion2ExplicacionAreayPerimetro(".linea2", datosPerimetro.linea2);
            opcion2ExplicacionAreayPerimetro(".formula3",datosPerimetro.formula3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosPerimetro.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosPerimetro.explicacionFormula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosPerimetro.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4",datosPerimetro.linea4);
        }

        if (linea1.textContent == datosArea.linea1 && textoInformativo.textContent == textoInformativoPerimetro){

            resultado.textContent = "P = " + perimetro;

            linea1.textContent = datosPerimetro.linea1;

            opcion2ExplicacionAreayPerimetro(".formula1", datosPerimetro.formula1);
            opcion2ExplicacionAreayPerimetro(".linea2", datosPerimetro.linea2);
            opcion2ExplicacionAreayPerimetro(".formula2", datosPerimetro.formula2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosPerimetro.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3", datosPerimetro.linea3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosPerimetro.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4",datosPerimetro.explicacionFormula4)
            opcion2ExplicacionAreayPerimetro(".formula5", datosPerimetro.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4", datosPerimetro.linea4);
            

        }else if (linea1.textContent == datosPerimetro.linea1 && textoInformativo.textContent == textoInformativoArea){
            resultado.textContent = "A = " + area;

            linea1.textContent = datosArea.linea1;

            opcion2ExplicacionAreayPerimetro(".formula1", datosArea.formula1);
            opcion2ExplicacionAreayPerimetro(".linea2", datosArea.linea2);
            opcion2ExplicacionAreayPerimetro(".formula2", datosArea.formula2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosArea.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3", datosArea.linea3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosArea.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4",datosArea.explicacionFormula4)
            opcion2ExplicacionAreayPerimetro(".formula5", datosArea.formula5);
            opcion2ExplicacionAreayPerimetro(".linea4", datosArea.linea4);
        }

        
    }

    console.log(inputsMayoresQueCero)

    if (linea1.textContent == "Ingrese algun valor para calcular" && inputsMayoresQueCero == true){

        var error1 = "NoHaElegidoQueOperacionRealizar";
        erroresPorUsuario(error1);

    }else if (inputLadoa < 0 || inputLadob < 0){

        var error3 = "valorMenorQueCero";
        erroresPorUsuario(error3);

    }else if (inputLadoa == "" || inputLadob == ""){

        var error2 = "inputVacio";
        erroresPorUsuario(error2)

    }else if (textoInformativo.textContent == "Por favor Ingrese un Valor ." || textoInformativo.textContent == "No se permiten valores negativos ." ){

        var erro4 = "NoHaElegidoQueOperacionRealizarDespuesDelError2oError3";
        erroresPorUsuario(erro4)
    }else{

        var sinErrores = "sinErrores";
        erroresPorUsuario(sinErrores);
        
    }


  
});

function erroresPorUsuario (claseDeError){

    var texto = document.querySelector("#texto");
    var inputLadoa = document.querySelector(".inputLadoa")
    var inputLadob = document.querySelector(".inputLadob")

    var error = "";

    if ( claseDeError  == "inputVacio"){

        texto.textContent = "Por favor Ingrese un Valor .";
        error =  "error";

    }else if (claseDeError == "valorMenorQueCero"){

        texto.textContent = "No se permiten valores negativos .";
        error=  "error";

    }else if (claseDeError == "NoHaElegidoQueOperacionRealizar" || claseDeError == "NoHaElegidoQueOperacionRealizarDespuesDelError2oError3"){

        texto.textContent = "Por favor elige que calculo vaz a Realizar ."
        error =  "error";
    
    }else if (claseDeError == "sinErrores"){

        inputLadoa.setAttribute("style", "border:2px solid #004aad;");
        inputLadob.setAttribute("style", "border:2px solid #004aad;");
    }

    if (error == "error") {
        
        texto.className = "colorInformativoTexto"; 
        inputLadoa.setAttribute("style", "border:2px solid #E74C3C;");
        inputLadob.setAttribute("style", "border:2px solid #E74C3C;");

    } 

    
}

function areaRectangulo (inputLadoa, inputLadob){

    var area = inputLadoa * inputLadob;

    return area;
}

function perimetroRectangulo (inputLadoa, inputLadob){

    var perimetro = (inputLadoa * 2) + (inputLadob * 2);

    return perimetro;
}