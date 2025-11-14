// app.js

// URL base de la API usada
const API_URL = "https://fakestoreapi.com/products";

// Clase que representa un producto del e-commerce
class Producto {
  constructor({ id, title, price, category, description }) {
    this.id = id;
    this.nombre = title;
    this.precio = price;
    this.categoria = category;
    this.descripcion = description;
  }

  // Muestra información del producto en la consola (no obligatorio, pero útil para pruebas)
  mostrarInfo() {
    console.log(`ID: ${this.id}`);
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Precio: $${this.precio}`);
    console.log(`Categoría: ${this.categoria}`);
    console.log(`Descripción: ${this.descripcion}`);
    console.log("---");
  }
}

// Clase que gestiona el carrito de compras
class Carrito {
  constructor() {
    this.items = [];
  }

  agregarProducto(producto) {
    this.items.push(producto);
  }
}

// Selección de elementos del DOM
const contenedorProductos = document.getElementById("lista-productos");
const contenedorCarrito = document.getElementById("carrito");

// Instancias principales
const carrito = new Carrito();
let productos = []; // almacenamiento local de productos

// Obtiene productos desde la API
async function obtenerProductosAPI() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    // Tomamos solo 9 productos para evitar scroll excesivo
    productos = data.slice(0, 8).map(item => new Producto(item));

    renderProductos();
  } catch (error) {
    console.log("Error al obtener productos:", error);

    contenedorProductos.innerHTML = `
      <p>No fue posible cargar los productos. Inténtalo más tarde.</p>
    `;
  }
}

// Renderiza la lista de productos en pantalla
function renderProductos() {
  contenedorProductos.innerHTML = "";

  productos.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("producto-card");

    div.innerHTML = `
      <p><strong>${prod.nombre}</strong></p>
      <p>Categoría: ${prod.categoria}</p>
      <p>Precio: $${prod.precio}</p>
      <p>${prod.descripcion}</p>
    `;

    // Botón agregar al carrito
    const btnAgregar = document.createElement("button");
    btnAgregar.textContent = "Agregar al carrito";
    btnAgregar.onclick = () => {
      carrito.agregarProducto(prod);
      renderCarrito();
    };

    div.appendChild(btnAgregar);
    contenedorProductos.appendChild(div);
  });
}

// Renderiza el carrito
function renderCarrito() {

  if (carrito.items.length === 0) {
    contenedorCarrito.innerHTML += "<p>El carrito está vacío.</p>";
    return;
  }

  carrito.items.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("carrito-item");

    div.innerHTML = `
      <p><strong>${item.nombre}</strong></p>
      <p>Precio: $${item.precio}</p>
    `;

    contenedorCarrito.appendChild(div);
  });
}

// Carga inicial de productos
obtenerProductosAPI();
