function ex3() {
    let ladoA = Number(document.getElementById("ladoA").value)
    let ladoB = Number(document.getElementById("ladoB").value)
    let ladoC = Number(document.getElementById("ladoC").value)
    
    if (ladoA + ladoB > ladoC && ladoA + ladoC > ladoB && ladoB + ladoC > ladoA) {
        document.getElementById("resultado").innerText = "É um triângulo!"

        if (ladoA === ladoB && ladoB === ladoC) {
            document.getElementById("tipo").innerText = "O triângulo equilátero"
        } else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) {
            document.getElementById("tipo").innerText = "O Isósceles!"
        } else {
            document.getElementById("tipo").innerText = "O Escaleno!"
        }
    } else {
        document.getElementById("resultado").innerText = "Não é triângulo bonitinho!"
        document.getElementById("tipo").innerText = ""
    }
}