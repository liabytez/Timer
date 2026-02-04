let valorTimeout = 0

function iniciarTimeout() {
    const valorInputTimeout = document.getElementById("numeroTimeout").value
    const salidaTimeout = document.getElementById("salidaTimeout")
    const botonTimeout = document.getElementById("botonTimeout")
    const loadingTimeout = document.getElementById("loadingTimeout")

    if (valorInputTimeout === null || valorInputTimeout <= 0) {
        document.getElementById("salidaTimeout").innerHTML = "Escribe un valor en milisegundos"
        return
    }
    valorTimeout = valorInputTimeout
    setTimeout(codigoDelTimeout, valorTimeout)
    loadingTimeout.style.display = "block"
    botonTimeout.disabled = true
    salidaTimeout.innerHTML = "Ejecutando timer"
}

function codigoDelTimeout() {
    document.getElementById("salidaTimeout").innerHTML = "Pasaron " + valorTimeout + " milisegundos"
    botonTimeout = document.getElementById("botonTimeout").disabled = false
    loadingTimeout = document.getElementById("loadingTimeout").style.display = "none"
}


function iniciarInterval() {
    const valorInputInterval = document.getElementById("numeroInterval").value
    const salidaInterval = document.getElementById("salidaInterval")
    const botonInterval  = document.getElementById("botonIntervalOn")

    if (valorInputInterval === null || valorInputInterval <= 0) {
        document.getElementById("salidaInterval").innerHTML = "Escribe un valor en milisegundos"
        return
    }
    valorInterval = valorInputInterval
    setInterval(ejecutarInterval, valorInterval)
    botonIntervalOn.disabled = true
    salidaInterval.innerHTML = "Esperando interval..."
}

function pararInterval() {

}

function ejecutarInterval() {
        const salidaInterval = document.getElementById("salidaInterval")
        iteracion++
        salidaInterval.innerHTML = "iteracion" + iteracion

}