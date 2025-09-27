import Pedido from "../models/Pedido.js"
import { nombres, tipos, precios } from "../data/data.js"
import { seleccionarAleatorio, esperar } from "../lib/auxiliares.js"

class PedidoService {
    /**
     * Simula el seguimiento del pedido, actualizando su estado
     * en intervalos específicos: Recibido → Preparando → Finalizado → Entregado
     * @param {Pedido} pedido 
     */
    async seguirProcesoPedido(pedido) {
        await esperar(1000)
        pedido.actualizarEstadoPedido("Recibido")
        await esperar(3000)
        pedido.actualizarEstadoPedido("Preparando")
        await esperar(1000)
        pedido.actualizarEstadoPedido("Finalizado")
        await esperar(1000)
        pedido.actualizarEstadoPedido("Entregado")
    }

    /**
     * Simula la realización de un pedido con un retraso aleatorio.
     * Retorna una promesa que se resuelve con un mensaje de éxito
     * @param {Pedido} pedido 
     * @returns {Promise<string>}
     */
    async realizarPedido(pedido) {
        const retraso = Math.floor(Math.random() * 10000) + 1

        return new Promise((resolve, reject) => {
            setTimeout(() => resolve(`Pedido ${pedido.nombre} exitoso. Tiempo de retraso en realizarlo: ${retraso / 1000} segundo/s`), retraso)
        })
    }

    /**
     * Genera un objeto Pedido con valores aleatorios de nombre, tipo y precio
     * @param {number} i - número secuencial para diferenciar los pedidos
     * @returns {Pedido}
     */
    generarPedidoAleatorio(i) {
        const nombre = seleccionarAleatorio(nombres) + ` #${i}`
        const tipo = seleccionarAleatorio(tipos)
        const precio = seleccionarAleatorio(precios)
    
        return new Pedido(nombre, tipo, precio)
    }

    /**
     * Maneja un pedido completo: genera un pedido aleatorio,
     * lo realiza y luego sigue su proceso de actualización de estado
     * @param {number} i - número secuencial del pedido
     */
    async manejarPedido(i) {
        const pedido = this.generarPedidoAleatorio(i)
        console.log(`Nuevo pedido: ${pedido.nombre}`)
        console.log(await this.realizarPedido(pedido))
        await this.seguirProcesoPedido(pedido)
    }

    /**
     * Genera pedidos de manera continua con intervalos aleatorios
     * y los maneja de forma independiente
     */
    async generarPedidosContinuamente() {
        let i = 1

        while (true) {
            const retraso = Math.floor(Math.random() * 10000) + 1
            await esperar(retraso)
            this.manejarPedido(i)
            i++
        }
    }
}

export default PedidoService
