function escreverTexto(texto, elementoId, velocidade = 50) {
    let i = 0;
    const elemento = document.getElementById(elementoId);
    elemento.textContent = "";

    const intervalo = setInterval(() => {
        elemento.textContent += texto.charAt(i);
        i++;

        if (i === texto.length) {
            clearInterval(intervalo);
        }
    }, velocidade);
}

function calculo() {
    let a = Number(document.getElementById("peso").value);
    let b = Number(document.getElementById("altura").value);

    let imc = a / (b * b);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Peso baixo";
    } 
    else if (imc < 25) {
        classificacao = "Peso normal";
    } 
    else if (imc < 30) {
        classificacao = "Sobrepeso";
    } 
    else if (imc < 35) {
        classificacao = "Obesidade grau 1";
    } 
    else if (imc < 40) {
        classificacao = "Obesidade grau 2";
    } 
    else {
        classificacao = "Obesidade grau 3";
    }

    let textoIMC = `Valor do IMC é ${imc.toFixed(2)}`;
    let textoClassificacao = `Classificação: ${classificacao}`;

    escreverTexto(textoIMC, "final", 40);

    setTimeout(() => {
        escreverTexto(textoClassificacao, "classificacao", 40);
    }, textoIMC.length * 40);
}

