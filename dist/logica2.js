"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    id;
    nombre;
    precio;
    stock;
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}
class Inventario {
    productos = new Map();
    agregar(producto) {
        this.productos.set(producto.nombre.toLowerCase(), producto);
    }
    buscarPorNombre(nombre) {
        return this.productos.get(nombre.toLowerCase());
    }
    listarTodos() {
        return Array.from(this.productos.values());
    }
    calcularValorTotal() {
        let total = 0;
        this.productos.forEach(p => total += (p.precio * p.stock));
        return total;
    }
}
const inv = new Inventario();
inv.agregar(new Producto(1, "Monitor OLED", 300, 2));
inv.agregar(new Producto(2, "Play 5", 500, 10));
console.log(inv.buscarPorNombre("Play 5"));
console.log(inv.buscarPorNombre("Monitor OLED"));
//# sourceMappingURL=logica2.js.map