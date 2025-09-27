# Sistema de Gestión de Pedidos

Este proyecto simula un **sistema de gestión de pedidos** en el que se generan pedidos aleatorios, se procesan con un retraso simulado y se actualizan sus estados hasta la entrega final.  

El sistema está compuesto por la clase `Pedido` y la clase `PedidoService`, que gestiona el ciclo de vida de los pedidos.

---

## Clases y Funciones

### Clase `Pedido`
Representa un pedido con su nombre, tipo y precio.

- **`actualizarEstadoPedido(estado)`**  
  Muestra en consola el nuevo estado del pedido (ej: "Recibido", "Preparando", "Finalizado", "Entregado").  
  Permite seguir el progreso de cada pedido en tiempo real.

---

### Clase `PedidoService`
Se encarga de gestionar la creación, procesamiento y seguimiento de los pedidos.

- **`seguirProcesoPedido(pedido)`**  
  Cambia el estado de un pedido en distintos intervalos de tiempo.  
  Simula el ciclo de vida de un pedido desde que se recibe hasta que se entrega.

- **`realizarPedido(pedido)`**  
  Simula la realización del pedido con un retraso aleatorio.  
  Representa el tiempo variable que puede tardar en procesarse un pedido.

- **`generarPedidoAleatorio(i)`**  
  Crea un pedido con nombre, tipo y precio seleccionados aleatoriamente.  
  Asegura variedad en los pedidos generados de forma automática.

- **`manejarPedido(i)`**  
  Genera un pedido aleatorio, lo procesa y sigue su progreso hasta la entrega.  
  Integra todas las funciones para manejar un pedido completo.

- **`generarPedidosContinuamente()`**  
  Crea pedidos indefinidamente en intervalos aleatorios.  
  Simula un flujo constante de pedidos en un entorno real.

---

## Estructura del Proyecto

```
|data
└── data.js # Datos base: nombres, tipos y precios de pedidos
|lib
└── auxiliares.js # Funciones auxiliares (esperar, seleccionarAleatorio)
|models
└── Pedido.js # Clase Pedido (representa un pedido)
|services
└── PedidoService.js # Lógica principal para gestionar pedidos
|index.js # Punto de entrada para ejecutar el sistema
```

## Funcionamiento General
1. Se generan pedidos con datos aleatorios (nombre, tipo y precio).  
2. Cada pedido pasa por un retraso simulado antes de confirmarse como exitoso.  
3. Una vez confirmado, el pedido avanza por las etapas: **Recibido → Preparando → Finalizado → Entregado**.  
4. El sistema puede generar pedidos de manera continua, simulando un servicio activo.  

---

## Instalación
```ssh
git clone https://github.com/fazcue/IFTS-29-Back-Desafio-Gestion-de-Pedidos.git
npm install
```

## Ejecución
Para iniciar el sistema, se crea una instancia de `PedidoService` y se ejecuta:

```javascript
import PedidoService from "./services/PedidoService.js"

const pedidoService = new PedidoService()
pedidoService.generarPedidosContinuamente()
```


Para correrlo:
```ssh
npm run dev
```