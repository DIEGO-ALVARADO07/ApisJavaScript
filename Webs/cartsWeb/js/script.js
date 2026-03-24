const URL = "http://localhost:3000/carts";

// =======================
// LISTAR TODOS LOS CARRITOS
// =======================
async function getCarts() {
    try {
        let res = await fetch(URL);
        let data = await res.json();

        let resultado = document.getElementById("resultado");
        resultado.innerHTML = "";

        data.forEach(cart => {
            resultado.innerHTML += `
                <div class="card">
                    <h3>Carrito ID: ${cart.id}</h3>
                    <p>Total: ${cart.total}</p>
                    <p>Productos: ${cart.totalProducts}</p>

                    <button onclick="verProductos(${cart.id})">Ver productos</button>
                    <button onclick="editCart(${cart.id})">Editar</button>
                    <button onclick="deleteCart(${cart.id})">Eliminar</button>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error al obtener carritos:", error);
    }
}

// =======================
// BUSCAR POR ID
// =======================
async function getCartById() {
    try {
        let id = document.getElementById("cartId").value;

        let res = await fetch(`${URL}/${id}`);
        let cart = await res.json();

        let resultado = document.getElementById("resultado");

        resultado.innerHTML = `
            <div class="card">
                <h3>Carrito ID: ${cart.id}</h3>
                <p>Total: ${cart.total}</p>
                <p>Productos: ${cart.totalProducts}</p>
            </div>
        `;

    } catch (error) {
        console.error("Error al buscar carrito:", error);
    }
}

// =======================
// VER PRODUCTOS
// =======================
async function verProductos(id) {
    try {
        let res = await fetch(`${URL}/${id}`);
        let cart = await res.json();

        let resultado = document.getElementById("resultado");

        resultado.innerHTML = `<h2>Productos del carrito ${id}</h2>`;

        cart.products.forEach(p => {
            resultado.innerHTML += `
                <div class="card">
                    <h4>${p.title}</h4>
                    <p>Precio: ${p.price}</p>
                    <p>Cantidad: ${p.quantity}</p>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error al ver productos:", error);
    }
}

// =======================
// ELIMINAR CARRITO
// =======================
async function deleteCart(id) {
    try {
        await fetch(`${URL}/${id}`, {
            method: "DELETE"
        });

        getCarts();

    } catch (error) {
        console.error("Error al eliminar carrito:", error);
    }
}

// =======================
// ABRIR MODAL CREAR
// =======================
function openCreateCart() {
    document.getElementById("overlay").style.display = "block";
    document.getElementById("modal").style.display = "block";

    document.getElementById("cartEditId").value = "";
    document.getElementById("productosForm").innerHTML = "";

    agregarProductoForm();
}

// =======================
// EDITAR CARRITO
// =======================
async function editCart(id) {
    try {
        let res = await fetch(`${URL}/${id}`);
        let cart = await res.json();

        document.getElementById("overlay").style.display = "block";
        document.getElementById("modal").style.display = "block";

        document.getElementById("cartEditId").value = id;

        let cont = document.getElementById("productosForm");
        cont.innerHTML = "";

        cart.products.forEach(p => {
            cont.innerHTML += `
                <div class="producto-item">
                    <input placeholder="Nombre" value="${p.title}">
                    <input placeholder="Precio" value="${p.price}">
                    <input placeholder="Cantidad" value="${p.quantity}">
                    <button onclick="this.parentElement.remove()">Eliminar</button>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error al editar carrito:", error);
    }
}

// =======================
// AGREGAR PRODUCTO AL FORM
// =======================
function agregarProductoForm() {
    let cont = document.getElementById("productosForm");

    cont.innerHTML += `
        <div class="producto-item">
            <input placeholder="Nombre">
            <input placeholder="Precio">
            <input placeholder="Cantidad">
            <button onclick="this.parentElement.remove()">Eliminar</button>
        </div>
    `;
}

// =======================
// CERRAR MODAL
// =======================
function cerrarModal() {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("modal").style.display = "none";
}

// =======================
// GUARDAR (CREATE / UPDATE)
// =======================
async function guardarCart() {
    try {
        let id = document.getElementById("cartEditId").value;

        let productosHTML = document.querySelectorAll(".producto-item");

        let products = [];

        productosHTML.forEach(p => {
            let inputs = p.querySelectorAll("input");

            products.push({
                title: inputs[0].value,
                price: parseFloat(inputs[1].value),
                quantity: parseInt(inputs[2].value)
            });
        });

        // CALCULAR TOTALES
        let total = 0;
        let totalQuantity = 0;

        products.forEach(p => {
            total += p.price * p.quantity;
            totalQuantity += p.quantity;
        });

        let cart = {
            products: products,
            total: total,
            discountedTotal: total,
            userId: 1,
            totalProducts: products.length,
            totalQuantity: totalQuantity
        };

        if (id) {
            // UPDATE
            await fetch(`${URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(cart)
            });
        } else {
            // CREATE
            await fetch(URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(cart)
            });
        }

        cerrarModal();
        getCarts();

    } catch (error) {
        console.error("Error al guardar carrito:", error);
    }
}

// =======================
// AUTO CARGA
// =======================
getCarts();