const button = document.querySelector("button")

function generateNumber() {

    const min = Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)

    if (max <= min) {
        alert("O número máximo não pode ser menor ou igual ao número mínimo")
    } else {
        const result = Math.floor(Math.random() * (max - min + 1)) + min

        alert(result)
    }
}

button.addEventListener("click", generateNumber)

