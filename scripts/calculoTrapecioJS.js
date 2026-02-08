var botonArea = document.querySelector(".botonArea")

botonArea.addEventListener("click",function(event){
    event.preventDefault();

    var textoInformativo = document.querySelector("#texto");

    textoInformativo.textContent = "Ingrese los datos que se piden a continuacion para calcular el area del trapecio:";

    texto.className = "border";
});

var botonPerimetro = document.querySelector(".botonPerimetro");

botonPerimetro.addEventListener("click", function(event){
    event.preventDefault();

    var textoInformativo = document.querySelector("#texto");

    textoInformativo.textContent  = "Reviza la explicacion para el calculo del Perimetro."

    texto.className = "border";

    var datosPerimetro = datosExplicacionPerimetro();
    var linea1 = document.querySelector(".linea1")
    if (linea1.textContent == "Ingrese algún valor para calcular." ){

        linea1.textContent = datosPerimetro.linea1;

        CrearEtiquetasDIVHTML(".explicacion", "divImagenExplicacion");
        crearEtiquetaImagen(".divImagenExplicacion", "imagenExplicacionPerimetro", "imagenExplicacionTrapecio.png")
        CrearEtiquetasPHTMl(".explicacion", "formula1", datosPerimetro.formula1);
        CrearEtiquetasPHTMl(".explicacion", "linea2", datosPerimetro.linea2);
        CrearEtiquetasPHTMl(".explicacion", "formula2", datosPerimetro.formula2)
        CrearEtiquetasPHTMl(".explicacion", "formula3", datosPerimetro.formula3);
        
       
        CrearEtiquetasPHTMl(".explicacion", "linea3",  datosPerimetro.linea3);
        CrearEtiquetasDIVHTML(".explicacion", "divformula4");
        CrearEtiquetasPHTMl(".divformula4","formula4", datosPerimetro.formula4); 
        CrearEtiquetasDIVHTML(".explicacion", "divformula5");
        CrearEtiquetasPHTMl(".divformula5", "formula5", datosPerimetro.formula5);
        
        CrearEtiquetasPHTMl(".explicacion", "linea4", datosPerimetro.linea4);

        var resul = document.querySelector(".resultado")
        resul.textContent = "Perimetro - Explicacion";

    }else if (linea1.textContent == "Para calcular el área del Trapecio hacemos uso de la siguiente formula :"){

        opcion2ExplicacionAreayPerimetro(".linea1", datosPerimetro.linea1);
        CrearEtiquetasDIVHTML("#prueba", "divImagenExplicacion");
        crearEtiquetaImagen(".divImagenExplicacion", "imagenExplicacionPerimetro", "imagenExplicacionTrapecio.png")
        opcion2ExplicacionAreayPerimetro(".formula1", datosPerimetro.formula1);
        opcion2ExplicacionAreayPerimetro(".linea2", datosPerimetro.linea2);
        opcion2ExplicacionAreayPerimetro(".formula2", datosPerimetro.formula2);
        opcion2ExplicacionAreayPerimetro(".formula3", datosPerimetro.formula3);
        opcion2ExplicacionAreayPerimetro(".linea3", datosPerimetro.linea3);
        opcion2ExplicacionAreayPerimetro(".formula4", datosPerimetro.formula4);
        opcion2ExplicacionAreayPerimetro(".formula5", datosPerimetro.formula5);
        opcion2ExplicacionAreayPerimetro(".flecha1", "");
        opcion2ExplicacionAreayPerimetro(".flecha2", "");
        opcion2ExplicacionAreayPerimetro(".explicacionFormula4", "");
        opcion2ExplicacionAreayPerimetro(".explicacionFormula5", "");
        opcion2ExplicacionAreayPerimetro(".formula5", "");
        opcion2ExplicacionAreayPerimetro(".formula5", "");
        opcion2ExplicacionAreayPerimetro(".formula6", "");
        opcion2ExplicacionAreayPerimetro(".formula7", "");
        opcion2ExplicacionAreayPerimetro(".formula8", "");
        opcion2ExplicacionAreayPerimetro(".linea4", "");
        opcion2ExplicacionAreayPerimetro(".linea5", "");
    }

})

function datosExplicacionPerimetro (){

    var datos = {

        linea1 : "Recuerda que el Perimetro es la longitud; es decir, la suma del valor de todos sus lados.",
        formula1 : "perimetro = a + b + c + d",
        linea2 : "Identificamos los datos, en este caso a = 5, b = 5, c = 20 Y d = 20. Sustituimos los datos como se muestra a continuacion : ",
        formula2 :  "perimetro = a + b + c + d",
        formula3 : "perimetro = 5 + 5 + 10 + 20",
        linea3 : "Finalmente realizamos la suma correspondiente.",
        formula4  : "perimetro = 5 + 5 + 10 + 20",
        formula5 : "perimetro = 40",
        linea4 : "Recuerda que siempre el Perimetro es expresado en unidades de medida (cm, m, ml, und.etc). En este caso usaremos centimetros. Por lo que el area del trapecio es = 40cm."
        
    }

    return datos;
}

function datosExplicacionArea (inputBaseMayor, inputBaseMenor, inputAltura, area){

    var datos = {
        
        linea1 : "Para calcular el área del Trapecio hacemos uso de la siguiente formula :",
        formula1 : "A = (baseMayor + baseMenor) x altura / 2",
        linea2 : "Usamos los valores que tenemos, en este caso los valores Ingresados : baseMayor = " + inputBaseMayor + ", baseMenor = " + inputBaseMenor + ", altura = " + inputAltura + ". Sustituimos los datos en la formula como se muestra a continuacion :",
        formula2 : "A = (baseMayor + baseMenor) x altura / 2",
        formula3 : "A = (" + inputBaseMayor + " + " + inputBaseMenor + ") x " + inputAltura + " / 2",
        linea3 : "Realizamos la suma que tenemos dentro de los parentecis. Luego, el valor de la suma lo multiplicamos por " + inputAltura + ".",
        formula4 : "A = (" + inputBaseMayor + " + " + inputBaseMenor + ") x " + inputAltura + " / 2",
        flecha : "⟶",
        explicacionFormula4 : "Sumamos " + inputBaseMayor + " + " + inputBaseMenor,
        formula5 : "A = (" + (parseInt(inputBaseMayor) + parseInt(inputBaseMenor)) + ") x " + inputAltura + " / 2",
        explicacionFormula5 : "Multiplicamos " + (parseInt(inputBaseMayor) + parseInt(inputBaseMenor)) + " x " + inputAltura,
        formula6 : "A = " + (parseInt(inputBaseMayor) + parseInt(inputBaseMenor)) * inputAltura + " / 2",
        linea4 : "Finalmente el valor obtenido de la multiplicacion ((" + (parseInt(inputBaseMayor) + parseInt(inputBaseMenor)) + ") x " + inputAltura + ") lo dividimos entre dos :",
        formula7 : "A = " + (parseInt(inputBaseMayor) + parseInt(inputBaseMenor)) * inputAltura + " / 2",
        formula8 : "A =" + area,
        linea5 : "Tenemos que el área del trapecio es = " + area
    }

    return datos
}

function calcularAreaTrapecio (linea1,textoInformativo,textoArea,resultado,area,datosArea){
    var linea5 = document.querySelector(".linea5")
    if (linea1.textContent == "Ingrese algún valor para calcular." && textoInformativo.textContent == textoArea ){

            resultado.textContent = "A = " + area;

            linea1.textContent = datosArea.linea1;

            CrearEtiquetasPHTMl(".explicacion", "formula1", datosArea.formula1);
            CrearEtiquetasPHTMl(".explicacion", "linea2", datosArea.linea2);
            CrearEtiquetasPHTMl(".explicacion", "formula2", datosArea.formula2);
            CrearEtiquetasPHTMl(".explicacion", "formula3", datosArea.formula3);
            CrearEtiquetasPHTMl(".explicacion", "linea3", datosArea.linea3);

            CrearEtiquetasDIVHTML(".explicacion","divFormula4")
            CrearEtiquetasPHTMl(".divFormula4", "formula4", datosArea.formula4);
            CrearEtiquetasPHTMl(".divFormula4", "flecha1", datosArea.flecha);
            CrearEtiquetasPHTMl(".divFormula4", "explicacionFormula4", datosArea.explicacionFormula4);

            CrearEtiquetasDIVHTML(".explicacion", "divFormula5")
            CrearEtiquetasPHTMl(".divFormula5", "formula5", datosArea.formula5);
            CrearEtiquetasPHTMl(".divFormula5", "flecha2", datosArea.flecha);
            CrearEtiquetasPHTMl(".divFormula5", "explicacionFormula5", datosArea.explicacionFormula5);

            CrearEtiquetasPHTMl(".explicacion", "formula6", datosArea.formula6);

            CrearEtiquetasPHTMl(".explicacion", "linea4", datosArea.linea4);
            CrearEtiquetasPHTMl(".explicacion", "formula7", datosArea.formula7);
            CrearEtiquetasPHTMl(".explicacion", "formula8", datosArea.formula8);
            CrearEtiquetasPHTMl(".explicacion", "linea5", datosArea.linea5);
            
        }else if (linea1.textContent == datosArea.linea1  && textoInformativo.textContent == textoArea ){

            resultado.textContent = "A = " + area;

            opcion2ExplicacionAreayPerimetro(".linea2", datosArea.linea2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosArea.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3", datosArea.linea3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosArea.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosArea.explicacionFormula4);
            opcion2ExplicacionAreayPerimetro(".formula5", datosArea.formula5);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula5", datosArea.explicacionFormula5);
            opcion2ExplicacionAreayPerimetro(".formula6", datosArea.formula6);
            opcion2ExplicacionAreayPerimetro(".linea4", datosArea.linea4);
            opcion2ExplicacionAreayPerimetro(".formula7", datosArea.formula7);
            opcion2ExplicacionAreayPerimetro(".formula8", datosArea.formula8);
            opcion2ExplicacionAreayPerimetro(".linea5", datosArea.linea5);


        }else if (linea1.textContent == "Recuerda que el Perimetro es la longitud; es decir, la suma del valor de todos sus lados." && textoInformativo.textContent == textoArea && resultado.textContent == ""){

            opcion2ExplicacionAreayPerimetro(".linea1", datosArea.linea1);

            opcion2ExplicacionAreayPerimetro(".imagenExplicacionPerimetro", "")//va ha ser igual a la imagen del areal
            opcion2ExplicacionAreayPerimetro(".formula1", datosArea.formula2);

            opcion2ExplicacionAreayPerimetro(".linea2",datosArea.linea2);

            opcion2ExplicacionAreayPerimetro(".formula2", datosArea.formula2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosArea.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3",datosArea.linea3);

            opcion2ExplicacionAreayPerimetro(".formula4", datosArea.formula4);
            opcion2ExplicacionAreayPerimetro(".flecha1", datosArea.flecha)
            opcion2ExplicacionAreayPerimetro(".explicacionFormula4", datosArea.explicacionFormula4);

            opcion2ExplicacionAreayPerimetro(".formula5", datosArea.formula5);
            opcion2ExplicacionAreayPerimetro(".flecha2", datosArea.flecha)
            opcion2ExplicacionAreayPerimetro(".explicacionFormula5", datosArea.explicacionFormula5);

            opcion2ExplicacionAreayPerimetro(".formula6", datosArea.formula6);

            opcion2ExplicacionAreayPerimetro(".linea4",datosArea.linea4);

            opcion2ExplicacionAreayPerimetro(".formula7", datosArea.formula7);
            opcion2ExplicacionAreayPerimetro(".formula8", datosArea.formula8);

            opcion2ExplicacionAreayPerimetro(".linea5",datosArea.linea5);

        }else if(linea1.textContent == "Recuerda que el Perimetro es la longitud; es decir, la suma del valor de todos sus lados." && resultado.textContent == "Perimetro - Explicacion" && textoInformativo.textContent == "Ingrese los datos que se piden a continuacion para calcular el area del trapecio:" ){

            opcion2ExplicacionAreayPerimetro(".linea1", datosArea.linea1);
            opcion2ExplicacionAreayPerimetro(".formula1", datosArea.formula2);

            opcion2ExplicacionAreayPerimetro(".linea2",datosArea.linea2);

            opcion2ExplicacionAreayPerimetro(".formula2", datosArea.formula2);
            opcion2ExplicacionAreayPerimetro(".formula3", datosArea.formula3);
            opcion2ExplicacionAreayPerimetro(".linea3",datosArea.linea3);

            opcion2ExplicacionAreayPerimetro(".formula4", datosArea.formula4);
            CrearEtiquetasPHTMl(".divformula4", "flecha1", datosArea.flecha)
            CrearEtiquetasPHTMl(".divformula4","explicacionFormula4", datosArea.explicacionFormula4);

            opcion2ExplicacionAreayPerimetro(".formula5", datosArea.formula5);
            CrearEtiquetasPHTMl(".divformula5", "flecha2", datosArea.flecha)
            CrearEtiquetasPHTMl(".divformula5","explicacionFormula5", datosArea.explicacionFormula5);

            CrearEtiquetasPHTMl(".divformula5", "formula6", datosArea.formula6);

            opcion2ExplicacionAreayPerimetro(".linea4",datosArea.linea4);

            CrearEtiquetasPHTMl(".explicacion", "formula7", datosArea.formula7)
            CrearEtiquetasPHTMl(".explicacion", "formula8", datosArea.formula8)

            CrearEtiquetasPHTMl(".explicacion", "linea5", datosArea.linea5)




        }
}

var botonCalcular = document.querySelector(".calcular");

botonCalcular.addEventListener("click",function(event){
    event.preventDefault();

    var textoInformativo = document.querySelector("#texto");
    var textoArea = "Ingrese los datos que se piden a continuacion para calcular el area del trapecio:";

    var inputBaseMayor  = document.querySelector(".baseMayor").value;
    var inputBaseMenor  = document.querySelector(".baseMenor").value;
    var inputAltura = document.querySelector(".altura").value;

    var linea1 = document.querySelector(".linea1")
    var resultado = document.querySelector(".resultado")

    var area = areaTrapecio(inputBaseMayor,inputBaseMenor,inputAltura);
    var datosArea = datosExplicacionArea(inputBaseMayor,inputBaseMenor,inputAltura,area);

    var textoInformativoVacioErrorAcidental2 = false;
    if (inputBaseMayor > 0 && inputBaseMenor > 0 && inputAltura > 0){

        textoInformativoVacioErrorAcidental2 = true;

        calcularAreaTrapecio(linea1,textoInformativo,textoArea,resultado,area,datosArea)
        
    }

    /*Errores accidentales por usuario*/

    if ( inputBaseMayor < 0 || inputBaseMenor < 0 || inputAltura < 0){
        
        var errorAccidental1 = "inputsMenoresQueCero";
        informarUsuarioErroresAccidentales(errorAccidental1)

    }else if (linea1.textContent == "Ingrese algún valor para calcular." && textoInformativoVacioErrorAcidental2 == true){

       var errorAccidental2 = "textoInformativoVacio";
       informarUsuarioErroresAccidentales(errorAccidental2)

    }else if (inputBaseMayor == "" || inputBaseMenor == "" || inputAltura == ""){
         if(textoInformativo.textContent =="Reviza la explicacion para el calculo del Perimetro." ){

            var errorAccidental5 = "perimetroTrapecio"
            informarUsuarioErroresAccidentales(errorAccidental5);

        }else{

            var errorAccidental3 = "inputsVacios";
            informarUsuarioErroresAccidentales(errorAccidental3)

        }
        
        
    }else if (textoInformativo.textContent == "No se permiten valores negativos." || textoInformativo.textContent == "Por favor ingrese un valor."){

        var errorAccidental4 = "noHaElegidoQueOperacionRealizar";
        informarUsuarioErroresAccidentales(errorAccidental4);

    }else if (textoInformativo.textContent == "Reviza la explicacion para el calculo del Perimetro."){

        var errorAccidental5 = "perimetroTrapecio"
        informarUsuarioErroresAccidentales(errorAccidental5);

    }else{

        var sinError = "sinErrores";
        informarUsuarioErroresAccidentales(sinError)
    }
   

});

function areaTrapecio (inputBaseMayor,inputBaseMenor,inputAltura){

    var dato1 = (parseInt(inputBaseMayor) + parseInt(inputBaseMenor)) * inputAltura

    var area = dato1 / 2

    return area;
}

function informarUsuarioErroresAccidentales (errorAccidental){

    var textoInformativo = document.querySelector("#texto")
    var inputBaseMayor = document.querySelector(".baseMayor")
    var inputBaseMenor = document.querySelector(".baseMenor")
    var inputAltura = document.querySelector(".altura")

    var error = false;
    if (errorAccidental == "inputsMenoresQueCero"){

        textoInformativo.textContent = "No se permiten valores negativos."
        error = true;

    }else if (errorAccidental == "inputsVacios"){

        textoInformativo.textContent = "Por favor ingrese un valor.";
        error = true;

    }else if (errorAccidental == "textoInformativoVacio" || errorAccidental == "noHaElegidoQueOperacionRealizar"){

        textoInformativo.textContent = "Por favor elige que calculo vaz a Realizar."
        error = true;

    }else if (errorAccidental == "perimetroTrapecio"){
  
        textoInformativo.setAttribute("style", "color:#004aad; font-size:30px;");
       

    }else if (errorAccidental == "sinErrores"){

        inputBaseMayor.setAttribute("style", "border:none;");
        inputBaseMenor.setAttribute("style", "border:none;"); 
        inputAltura.setAttribute("style", "border:none;");

    }
    if (error == true){

        textoInformativo.className ="colorInfromativoErrorAccidental"
        inputBaseMayor.setAttribute("style", "border:2px solid #E74C3C;");
        inputBaseMenor.setAttribute("style", "border:2px solid #E74C3C;");
        inputAltura.setAttribute("style", "border:2px solid #E74C3C;");
    }
    
}