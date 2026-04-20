interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}

class UsuarioService {
  private usuarios: Usuario[] = [];

  crear(usuario: Usuario): void {
    
    const repetidos = this.usuarios.filter(u => u.id === usuario.id);

    if (repetidos.length > 0) {
      console.log(`Error: El ID ${usuario.id} ya existe.`);
    } else {
      this.usuarios.push(usuario);
      console.log(`Usuario ${usuario.nombre} creado.`);
    }
  }

  desactivar(id: number): void {
   
    const encontrados = this.usuarios.filter(u => u.id === id);

    if (encontrados.length > 0) {
  
      encontrados[0]!.activo = false;
      console.log(`Usuario con ID ${id} desactivado.`);
    } else {
      console.log("Usuario no encontrado.");
    }
  }

  listarActivos(): Usuario[] {
    
    return this.usuarios.filter(u => u.activo === true);
  }
}


const servicio = new UsuarioService();
servicio.crear({ id: 1, nombre: "Alejandro", correo: "alejandroalzatesema@gmail.com", activo: true });
servicio.desactivar(1);
console.log(servicio.listarActivos());