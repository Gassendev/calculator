function multiplicar() {

    let num1 = parseInt(document.getElementById("primeiro").value);
    let num2 = parseInt(document.getElementById("segundo").value);

    if (isNaN(num1) || isNaN(num2)) {
        return document.getElementById("resultado").innerHTML = "Informe um numero valido."
    } else {
        return document.getElementById("resultado").innerHTML = num1 * num2
    }
}

function dividir() {
    let num1 = parseFloat(document.getElementById("primeiro").value);
    let num2 = parseFloat(document.getElementById("segundo").value)

    if (num1 == 0) {
        return document.getElementById("resultado").innerHTML = "O numerador nao pode ser igual a zero.";
    } else if (isNaN(num1) || isNaN(num2)) {
        return document.getElementById("resultado").innerHTML = "Digite um numero valido, por favor.";
    } else {
        return document.getElementById("resultado").innerHTML = num1 / num2;
    }
}

function soma() {
    let num1 = parseFloat(document.getElementById("primeiro").value);
    let num2 = parseFloat(document.getElementById("segundo").value);

    if(isNaN(num1) || isNaN(num2)) {
        return document.getElementById("resultado").innerHTML = "Digite numeros validos, por favor.";
    } else {
        return document.getElementById("resultado").innerHTML = num1 + num2;
    }
}

function subtrair() {
    let num1 = parseFloat(document.getElementById("primeiro").value);
    let num2 = parseFloat(document.getElementById("segundo").value);

    if(isNaN(num1) || isNaN(num2)) {
        return document.getElementById("resultado").innerHTML = "Informe numeros validos, por favor.";
    } else {
        return document.getElementById("resultado").innerHTML = num1 - num2;
    }
}