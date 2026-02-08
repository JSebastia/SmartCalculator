var botonArea = document.querySelector(".botonArea");

botonArea.addEventListener("click",function(event){
    event.preventDefault();

    var texto = document.querySelector(".text");

    texto.textContent = "Ingrese el valor de la Diagonal mayor y la Diagonal menor para calcular el Area."
});

var botonCalcular = document.querySelector(".calcular")

botonCalcular.addEventListener("click",function(event){
    event.preventDefault();

    var diagonalMayor = document.querySelector(".inputDiagonalMayor").value;
    var diagonalMenor = document.querySelector(".inputDiagonalMenor").value;

    var area = (diagonalMayor * diagonalMenor) / 2;

    var resultado = document.querySelector(".resultado")

    resultado.textContent = "A = " + area;

    /*Explicacion del resultado del Area*/

    var linea1 = document.querySelector(".linea1");

    linea1.textContent ="Para calcular el Area del Rombo hacemos uso de la siguiente formula:"

    var formula1 = document.querySelector(".formula1");

    formula1.textContent ="Diagonal mayor * Diagonal menor / 2"

    var linea2 = document.querySelector(".linea2");

    linea2.textContent = "Como primer paso tomamos los datos que tenemos, en este caso los datos ingresados: Diagonal mayor = " + diagonalMayor + " y Diagonal menor = " + diagonalMenor + ". Sustituimos los datos en la formula:"

    var formula2 = document.querySelector(".formula2");

    formula2.textContent = formula1.textContent;

    var formula3 = document.querySelector(".formula3");

    formula3.textContent = diagonalMayor + " * " + diagonalMenor + " / " + " 2";

    var linea3 = document.querySelector(".linea3");

    linea3.textContent = "Como segundo paso realizamos las operaciones que tenemos en la formula. Multiplicamos los valores de las diagonanles (" + diagonalMayor + " * " + diagonalMenor + ") y dividimos ese valor optenido entre 2; como se muestra a continuacion:"
    
    var formula4 = document.querySelector(".formula4");

    formula4.textContent = formula3.textContent;

    var formula5 = document.querySelector(".formula5");

    formula5.textContent = (diagonalMayor * diagonalMenor) + " / " + "2";

    var formula6 = document.querySelector(".formula6");

    formula6.textContent = area;

    var linea4 = document.querySelector(".linea4");

    linea4.textContent = "Finalmente tenemos que el Area del Rombo es igual a " + area;






});

