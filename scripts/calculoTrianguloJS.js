var area = document.querySelector(".botonArea");


area.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");

    texto.textContent = "Ingrese el valor de la altura y la base del triangulo para calcular el area .";

    texto.className = "border";

})

var perimetro = document.querySelector(".botonPerimetro")

perimetro.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector("#texto");

    texto.textContent = "Reviza el apartado explicación ."

    texto.className = "border"

    var linea1 = document.querySelector(".linea1")

    linea1.textContent = "para calcular el perimetro del triangulo realizamos la suma del valor de todos sus lados"

})




function datosExplicacionArea (inputBase,inputAltura,area){

    var datos = {

        linea1 : "Para calcular el Area del Triangulo hacemos uso de la siguente Formula : ",
        formula1 : "A = base x altura / 2",
        linea2 : "Hacemos uso de los valores que tenemos, en este caso los valores Ingresados : Base = " + inputBase + " y Altura = " + inputAltura + ". Sustituimos los datos en la formula como se muestra a Continuacion : ",
        formula2 : "A = base x altura / 2",
        formula3 : "A = " + inputBase + " x " + inputAltura + " / 2",
        linea3 : "Realizamos la multiplicacion correspondiente y lo dividimos entre 2 .",
        formula4 :"A = " + inputBase + " x " + inputAltura + " / 2",
        formula5 : "A = " + (inputBase * inputAltura) + " / 2",
        flecha : "⟶",
        explicacionFormula4 : "Multiplicamos (" + inputBase + " x " + inputAltura + ")",
        formula6 : "A = " + area,
        explicacionFormula5 : "Dividimos entre dos (" + (inputBase * inputAltura) + " / 2)",
        linea4 : "El área del Triangulo es = " + area
    }

    return datos;
}

var calcular = document.querySelector(".calcular");

calcular.addEventListener("click",function(event){
    event.preventDefault();

    var textoInformativo = document.querySelector("#texto");
    var textoArea = "Ingrese el valor de la altura y la base del triangulo para calcular el area .";

    var inputBase = document.querySelector(".inputAltura").value;
    var inputAltura = document.querySelector(".inputBase").value;

    var linea1 = document.querySelector(".linea1");
    var resultado = document.querySelector(".resultado");

    var area = areaTriangulo(inputBase,inputAltura);
    var datosArea = datosExplicacionArea(inputBase,inputAltura,area);

    var inputsMayoresQueCero = false;
    if (inputBase > 0 && inputAltura > 0){

        inputsMayoresQueCero = true

        if (textoInformativo.textContent == textoArea && linea1.textContent == "Ingrese algún valor para calcular."){

            resultado.textContent = "A = " + area;

            linea1.textContent = datosArea.linea1;

            CrearEtiquetasPHTMl(".explicacion", "formula1", datosArea.formula1);
            CrearEtiquetasPHTMl(".explicacion", "linea2", datosArea.linea2 );
            
            CrearEtiquetasDIVHTML(".explicacion","divExplicacionImagen")
            CrearEtiquetasDIVHTML(".divExplicacionImagen","divImagen");
            crearEtiquetaImagen(".divImagen", "imgaenExTriangulo", "triaguloExplicacion3.png")
            CrearEtiquetasPHTMl(".divImagen", "alturaEx", "h = " + inputAltura)

            CrearEtiquetasPHTMl(".divExplicacionImagen", "baseEx", "base = " + inputBase );

            CrearEtiquetasDIVHTML(".explicacion","divExplicacionFormulasImagen")
            CrearEtiquetasDIVHTML(".divExplicacionFormulasImagen","divFormula2");
            CrearEtiquetasPHTMl(".divFormula2", "formula2", datosArea.formula2);
            CrearEtiquetasDIVHTML(".divExplicacionFormulasImagen","divFormula3");
            CrearEtiquetasPHTMl(".divFormula3", "formula3", datosArea.formula3);

            CrearEtiquetasPHTMl(".explicacion", "linea3", datosArea.linea3);
           
            CrearEtiquetasDIVHTML(".explicacion","divFormula4");
            CrearEtiquetasPHTMl(".divFormula4", "formula4", datosArea.formula4);  
            CrearEtiquetasPHTMl(".divFormula4", "flecha1", datosArea.flecha);
            CrearEtiquetasPHTMl(".divFormula4", "explicacionFormula4", datosArea.explicacionFormula4)

            CrearEtiquetasDIVHTML(".explicacion","divFormula5")
            CrearEtiquetasPHTMl(".divFormula5", "formula5", datosArea.formula5);
            CrearEtiquetasPHTMl(".divFormula5", "flecha1", datosArea.flecha);
            CrearEtiquetasPHTMl(".divFormula5", "explicacionFormula5", datosArea.explicacionFormula5)

            CrearEtiquetasPHTMl(".explicacion", "formula6", datosArea.formula6);    
            
            CrearEtiquetasPHTMl(".explicacion", "linea4", datosArea.linea4);

        }else if (linea1.textContent == datosArea.linea1 && textoInformativo.textContent == textoArea){


            resultado.textContent = "A = " + area;

            opcion2ExplicacionAreayPerimetro(".linea2", datosArea.linea2);
            opcion2ExplicacionAreayPerimetro(".alturaEx", "h = " + inputAltura);
            opcion2ExplicacionAreayPerimetro(".baseEx", "Base  = " + inputBase);
            opcion2ExplicacionAreayPerimetro(".formula3", datosArea.formula3);
            opcion2ExplicacionAreayPerimetro(".formula4", datosArea.formula4);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula5", datosArea.explicacionFormula4);  
            opcion2ExplicacionAreayPerimetro(".formula5", datosArea.formula5);
            opcion2ExplicacionAreayPerimetro(".explicacionFormula5", datosArea.explicacionFormula5);
            opcion2ExplicacionAreayPerimetro(".formula6", datosArea.formula6);
            opcion2ExplicacionAreayPerimetro(".linea4", datosArea.linea4);

        }
    }
    console.log(inputsMayoresQueCero)
    if (linea1.textContent == "Ingrese algún valor para calcular." && inputsMayoresQueCero == true){

        var error5 = "NoHaElegidoQueOperacionRealizar2";
        erroresPorUsuario(error5);

    }else if (inputAltura < 0 || inputBase < 0){

        var error1 = "inputMenorQueCero";
        erroresPorUsuario(error1)

    }else if (inputAltura == "" || inputBase == ""){

        var error2 = "inputVacio";
        erroresPorUsuario(error2);

    }else if (textoInformativo.textContent == "Por favor ingrese un valor ." || textoInformativo.textContent == "No se permiten valores Negativos ." ){

        var error3 = "noHaElegidoQueOperacionRealizar";
        erroresPorUsuario(error3);

    }else{

        var sinError = "sinErrores";
        erroresPorUsuario(sinError)
    }


    
});

function areaTriangulo (inputBase,inputAltura){

    var area = (inputBase* inputAltura) / 2;
    return area;
}


function erroresPorUsuario (claseDeError){

    var texto= document.querySelector("#texto");

    var inputBase = document.querySelector(".inputAltura");
    var inputAltura = document.querySelector(".inputBase");

    var error = false;

    if (claseDeError == "inputMenorQueCero"){

        texto.textContent = "No se permiten valores Negativos ."
        error = true;

    }else if (claseDeError == "inputVacio"){

        texto.textContent = "Por favor ingrese un valor ."
        error = true;

    }else if (claseDeError == "noHaElegidoQueOperacionRealizar" || claseDeError == "NoHaElegidoQueOperacionRealizar2" ){

        texto.textContent =  "Por favor elige que calculo vaz a Realizar .";
        error = true;
        
    }else if (claseDeError == "sinErrores"){

        inputAltura.setAttribute("style", "border:none;");
        inputBase.setAttribute("style", "border:none;");
    }

    if (error == true){

        texto.className = "colorErrorTexto"; 
        inputAltura.setAttribute("style", "border:2px solid #E74C3C;");
        inputBase.setAttribute("style", "border:2px solid #E74C3C;");
    }
}
