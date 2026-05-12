function ex5() {
    let nota = Number(document.getElementById("nottinha").value)

    if (nota >= 6) {
        document.getElementById("resultado").innerText = "Congratulations, você passou!!"
    } else if (nota < 4) {
        document.getElementById("resultado").innerText = "Reprovou diretooo"
    } else if (nota > 4 & nota <= 5.9) {
        document.getElementById("resultado").innerText = "Recuperação pra você"
    }
}