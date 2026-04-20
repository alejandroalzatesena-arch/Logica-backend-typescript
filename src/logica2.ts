class Producto {
  constructor(
    public id: number, 
    public nombre: string, 
    public precio: number, 
    public stock: number
  ) {}
}

class Inventario {

  private productos = new Map<string, Producto>();

  agregar(producto: Producto): void {
    this.productos.set(producto.nombre.toLowerCase(), producto);
  }

  buscarPorNombre(nombre: string): Producto | undefined {
    return this.productos.get(nombre.toLowerCase());
  }

  listarTodos(): Producto[] {
    return Array.from(this.productos.values());
  }

  calcularValorTotal(): number {
    let total = 0;
    this.productos.forEach(p => total += (p.precio * p.stock));
    return total;
  }
}

const inv = new Inventario();
inv.agregar(new Producto(1, "Monitor OLED", 300, 2));
inv.agregar(new Producto(2, "Play 5" , 500, 10));
console.log(inv.buscarPorNombre("Play 5"));
console.log(inv.buscarPorNombre("Monitor OLED")); 