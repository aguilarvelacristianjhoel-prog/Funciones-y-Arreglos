const productos = [
    { id: 1, nombre: "Laptop", precio: 1200, categoria: "Tecnologia", stock: 5 },
    { id: 2, nombre: "Mouse", precio: 25, categoria: "Tecnologia", stock: 15 },
    { id: 3, nombre: "Teclado", precio: 45, categoria: "Tecnologia", stock: 10 },
    { id: 4, nombre: "Monitor", precio: 300, categoria: "Tecnologia", stock: 8 },
    { id: 5, nombre: "Impresora", precio: 250, categoria: "Tecnologia", stock: 4 },
    { id: 6, nombre: "Silla", precio: 180, categoria: "Muebles", stock: 7 },
    { id: 7, nombre: "Escritorio", precio: 400, categoria: "Muebles", stock: 3 },
    { id: 8, nombre: "Lampara", precio: 50, categoria: "Hogar", stock: 12 },
    { id: 9, nombre: "Ventilador", precio: 90, categoria: "Hogar", stock: 6 },
    { id: 10, nombre: "Microondas", precio: 220, categoria: "Hogar", stock: 2 },
    { id: 11, nombre: "Refrigeradora", precio: 800, categoria: "Hogar", stock: 1 },
    { id: 12, nombre: "Celular", precio: 600, categoria: "Tecnologia", stock: 9 },
    { id: 13, nombre: "Tablet", precio: 350, categoria: "Tecnologia", stock: 5 },
    { id: 14, nombre: "Audifonos", precio: 70, categoria: "Tecnologia", stock: 20 },
    { id: 15, nombre: "Smartwatch", precio: 150, categoria: "Tecnologia", stock: 11 },
    { id: 16, nombre: "Mochila", precio: 80, categoria: "Accesorios", stock: 13 },
    { id: 17, nombre: "Cuaderno", precio: 10, categoria: "Utiles", stock: 50 },
    { id: 18, nombre: "Lapicero", precio: 2, categoria: "Utiles", stock: 100 },
    { id: 19, nombre: "Calculadora", precio: 35, categoria: "Utiles", stock: 18 },
    { id: 20, nombre: "Proyector", precio: 500, categoria: "Tecnologia", stock: 2 }
];
//////////.forEach ////////////

//funcion anonima tradicional

productos.forEach(function(producto) {
    console.log(producto);
});

// Funcion Flecha

productos.forEach((producto) => {
    console.log(
        `ID: ${producto.id} | Nombre: ${producto.nombre} | Precio: S/ ${producto.precio} | Categoria: ${producto.categoria} | Stock: ${producto.stock}`
    );
});

/*El método .forEach() devuelve undefined, por lo que no puede utilizarse para crear un nuevo arreglo o 
almacenar resultados. Su función principal es recorrer cada elemento del arreglo y 
ejecutar una acción en ellos. */

////////// .map /////////////

const etiquetas = productos.map(producto => {
    return `PRODUCTO: ${producto.nombre} - $${producto.precio}`;
});

console.log(etiquetas);

/*Se utiliza .map() porque permite crear un nuevo arreglo con las etiquetas de los productos. 
.forEach() solo recorre los elementos y no devuelve un nuevo arreglo, 
entonces .map() es la opción más adecuada para transformar datos. */

/////////// .filter /////////

const categoria = "Tecnologia";

const productosDisponibles = productos.filter(producto =>
    producto.categoria === categoria && producto.stock > 0
);

console.log(productosDisponibles);

/*No, el arreglo original productos no se modifica después de usar .filter(), 
porque este método no altera los datos originales, sino que crea y 
devuelve un nuevo arreglo con los elementos que cumplen la condición. */


/////////// .find ///////////

const idBuscado = 12;

const productoEncontrado = productos.find(producto => producto.id === idBuscado);

if (productoEncontrado) {
    console.log("Producto encontrado:");
    console.log(productoEncontrado);
} else {
    console.log("No se encontró un producto con ese ID.");
}

/*El método .find() devolvería únicamente el primer producto que cumpla la condición 
y dejaría de buscar inmediatamente. Es decir, aunque existieran dos o más productos con el mismo id, 
solo retornaría el primero y los demás seran olvidados. */


/////////// .reduce ////////////

const totalValorStock = productos.reduce((acumulador, producto, index) => {

    const valorProducto = producto.precio * producto.stock;
    const nuevoAcumulador = acumulador + valorProducto;

    console.log(
`Iteración ${index + 1}
Producto: ${producto.nombre}
Valor del producto: ${valorProducto}
Acumulador antes: ${acumulador}
Acumulador después: ${nuevoAcumulador}
`
    );

    return nuevoAcumulador;

}, 0);

console.log("TOTAL:", totalValorStock);


//////////// .some //////////////

const hayProductoCaroo = productos.some((producto) => {
    return producto.precio > 500;
});

console.log("¿Existe algún producto mayor a $500?:", hayProductoCaroo);

/*La diferencia es que .some() devuelve un valor booleano (true o false) , mientras que 
.filter() devuelve un nuevo arreglo con todos los elementos que cumplen esa condición. */


const producto = {
    nombre: "Laptop",
    precio: 1200,

    mostrarNombre: () => {
        console.log("Nombre del producto:", this.nombre);
    }
};

producto.mostrarNombre();

/*Esto ocurre porque las funciones flecha no tienen su propio this. En lugar de eso,
heredan el this del contexto donde fueron creadas (ámbito léxico), 
que en este caso no es el objeto producto, sino el contexto global (o undefined en modo estricto).
Por eso, this.nombre no apunta al objeto, y el resultado es undefined. */
