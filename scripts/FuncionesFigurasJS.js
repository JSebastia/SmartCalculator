function CrearEtiquetasPHTMl(clase,claseEtiquetaP,contenido){

    var divPrincipal = document.querySelector(clase)
    var etiquetaPHTML = document.createElement("p");
    etiquetaPHTML.classList.add(claseEtiquetaP)
    etiquetaPHTML.textContent = contenido;
    divPrincipal.appendChild(etiquetaPHTML)   

}

function CrearEtiquetasDIVHTML(divPri,clase){

    var divPrincipal = document.querySelector(divPri)
    var etiquetaDiv = document.createElement("div");
    etiquetaDiv.classList.add(clase);
    divPrincipal.appendChild(etiquetaDiv);

}

function opcion2ExplicacionAreayPerimetro (clases, datos){

    var formulas = document.querySelector(clases)
    formulas.textContent = datos;

}

function crearEtiquetaImagen (clase,claseImagen,ruta){

    var divPrincipal = document.querySelector(clase)
    var img = document.createElement("img");
    img.classList.add(claseImagen);
    img.src = ruta;
    divPrincipal.appendChild(img)

}
