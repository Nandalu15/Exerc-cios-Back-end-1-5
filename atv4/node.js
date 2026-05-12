function ex4() {
    let A = Number(document.getElementById("nA").value)
    let B = Number(document.getElementById("nB").value)
    let C = Number(document.getElementById("nC").value)

    if (A > B & A > C) {
        document.getElementById("resultado").innerText = "O primeiro é o maioral."
    } else if (B > A & B > C) {
        document.getElementById("resultado").innerText = "O segundo é o maioral."
    } else if (C > A & C > B) {
        document.getElementById("resultado").innerText = "O terceiro é o maioral."
    } else {
        document.getElementById("resultado").innerText = "São todos iguais."
    }
}
