class Contacto {
    constructor(nombre, telefono, email) {
        this.nombre = nombre;
        this.telefono = telefono;
        this.email = email;
    }
    getInfo () {
        return `${this.nombre} (Tel. ${this.telefono}) - Email: ${this.email}`;
    }
}
function crearContacto() {
    let nombre = document.getElementById("nombre");
    let telefono = document.getElementById("telefono");
    let email = document.getElementById("email")
}
class ListaContactos {
    constructor() {
        this.contactos = [];
    }
    agregarContacto(contacto) {
        this.contactos.push(contacto);
    }
    listar() {
        return this.contactos;
    }
}