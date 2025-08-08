
//Crea una clase Ficha, con su constructor, que se usará para almacenar el
//número de kilómetros recorridos por una persona en cada sesión de ejercicios.
//Las propiedades de la clase serán:● nombre● sesiones ● numsesiones
//El nombre es el de la persona, en los sesiones se almacenará el numero de
//kilometros recorridos en cada sesión y numsesiones contiene el número de
//sesiones anotadas. Tiene dos métodos: ● anotar: anota los kilómetros 
//● media: calcula la media de kilómetros recorridos.

class Ficha{
    constructor(nombre,sesiones, numsesiones){
        this.nombre= nombre;
        this.sesiones= sesiones;
        this.numsesiones= numsesiones;
    }
    anotar(kilometros){
        this.sesiones.push(kilometros);
        this.numsesiones++;
    }
    media(){
        let totalSesiones = 0;
        for (let i = 0; i < this.sesiones.length; i++) {
            this.sesiones[i] = parseFloat(this.sesiones[i]);
            totalSesiones+= this.sesiones[i];
        }
        let media=totalSesiones/this.numsesiones;
        console.log("La media es" + media);
        return media;
    }
}

//En esta ocasión tienes una lista de clientes, cada cliente es un objeto con
//atributos: nombre, email, telefono. Se quiere crear una clase Factura para
//gestionar las facturas emitidas a los clientes. Las propiedades de esta clase son
//● idCliente: número de cliente (su lugar en la lista de clientes)
//● total: número con el importe total de la factura
//● estado: pagada o pendiente
//Los métodos serán
//●cobrar(): pone el estado en pagada.
//●imprimir(): imprime los datos de la factura Para probar crea tres clientes y al
//menos una factura.

class Cliente {
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }   
}
class Factura{
    constructor(idcliente,total,cliente){
        this.idcliente=idcliente;
        this.total=total;
        this.estado=estado;
        this.cliente =cliente;
    }
    cobrar(){
        this.estado="pagada";}

    imprimir(){
        console.log("Datos de cliente:"+ this.cliente.nombre+ this.cliente.email + this.cliente.telefono) + "total a pagarr"+ this.total+"estado de facutaa"+this.estado;
    }
    
}

let cliente1= new Cliente("belen","bel@gmail.com","38712345678");
let factura1= new Factura(1, 25.000, cliente1);
factura1.cobrar();
factura1.imprimir();

let cliente2= new Cliente("ana","ana@gmail.com","38722345678");
let factura2= new Factura(2, 55.000, cliente2);
factura2.cobrar();
factura2.imprimir();

let cliente3= new Cliente("jorge","jor@gmail.com","355722345678");
let factura3= new Factura(3, 55.000, cliente3);
factura3.cobrar();
factura3.imprimir();


//Un artículo tiene un nombre, un proveedor y un precio. Y un proveedor tiene un
//nombre, email y teléfono. Se pide definir una clase (Proveedor) para implementar
//el objeto proveedor y otra (Articulo) para el objeto artículo. Este objeto tiene los
//siguientes atributos o propiedades:
//● proveedor: un objeto proveedor
//● nombre: una cadena
//● precio: un número
//Y los siguientes métodos:
//● telefono(): devuelve un objeto con el nombre y telefono del proveedor Por su
//parte el objeto proveedor tiene como propiedades
//● nombre: cadena de texto
//● email: un email
//● teléfono: una cadena de dígitos Puedes implementarlo con create, function o
//con class

class Proveedor{
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }
}

class Articulo {
    constructor(proveedor, nombre, precio) {
        this.proveedor = proveedor;
        this.nombre = nombre;
        this.precio = precio;
    }
    telefono() {
        console.log("datos del proveedor:" +"nombre" +this.proveedor.nombre + "tel"+this.proveedor.telefono);
        return{nombre, telefono};
}
}