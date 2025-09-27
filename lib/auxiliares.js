function seleccionarAleatorio(array) {
    const aleatorio = Math.floor(Math.random() * array.length)
    return array[aleatorio]
}

function esperar(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms)
    })
}

export { seleccionarAleatorio, esperar }
