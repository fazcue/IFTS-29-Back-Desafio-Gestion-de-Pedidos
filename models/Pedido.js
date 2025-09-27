class Pedido {
    constructor(nombre, contenido, precio) {
        this.nombre = nombre
        this.contenido = contenido
        this.precio = precio
    }

    /**
    * Actualiza el estado del pedido y lo muestra por consola
    * @param {string} estado - Nuevo estado del pedido (Recibido, Preparando, etc.)
    */
    actualizarEstadoPedido(estado) {
        console.log(`Pedido ${this.nombre}: ${estado}`)
    }
}

export default Pedido
