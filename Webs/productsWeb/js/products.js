
//función para consulta todos los productos 
async function getAllProducts(){
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/products", { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  // //conversión de la respuesta en json
  let products=await response.json();

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
  var container=document.getElementById("container");
    container.innerHTML="";
  //ciclo para mostrar los productos
  products.forEach(product => {
       tableLoad(product);
});
}

//función para consulta todos los productos 
async function getFindByIdProduct(){
  var id=document.getElementById("idFilter").value
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/products/"+id, { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  //conversión de la respuesta en json
  let product=await response.json();
  console.log(product);

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
      container.innerHTML="";
  tableLoad(product);
}


 function overlay() {
  // Crear overlay
  const overlay = document.createElement("div");
  overlay.id = "overlay";

  document.body.appendChild(overlay);

  // Mostrar modal
  const modal = document.getElementById("modelCreate");
  modal.style.display = "block";

  // Cerrar al hacer click afuera
  overlay.onclick = () => {
    modal.style.display = "none";
    overlay.remove();
  };
}


async function createProducts(){

  let nameProduct = document.getElementById("nameProduct").value.trim();
  let priceProduct = document.getElementById("priceProduct");

  var priProduct = parseFloat(priceProduct.value);
  if(nameProduct === "" || isNaN(priProduct)){
    alert("Campos vacíos");
    return;
  }

  let product = {
    title: nameProduct,
    price: priProduct
  };

  try{
    let response = await fetch("http://localhost:3000/products", { 
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    let data = await response.json();

    console.log("Producto creado:", data);

    getAllProducts();

  } catch (error){
    console.error("Error:", error);
  }
}
async function deleteProduct(id){

  if(!id){
    alert("ID inválido");
    return;
  }

  try {
    let response = await fetch(`http://localhost:3000/products/${id}`, {
      method: "DELETE"
    });

    if(response.ok){
      console.log("Producto eliminado");
      getAllProducts();
    }

  } catch(error){
    console.error(error);
  }
}


function confirmDelete(){
  let modal = document.getElementById("modelDelete");
  let id = modal.getAttribute("data-id");

  deleteProduct(id);
}



async function updateProduct(id){

  let name = document.getElementById("updateName").value.trim();
  let price = parseFloat(document.getElementById("updatePrice").value);

  // validar
  if(name === "" || isNaN(price)){
    alert("Datos inválidos");
    return;
  }

  let product = {
    title: name,
    price: price
  };

  try {
    let response = await fetch(`http://localhost:3000/products/${id}`, {
      method: "PUT", // 🔥 IMPORTANTE
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    if(response.ok){
      console.log("Producto actualizado");

      // cerrar modal (opcional)
      document.getElementById("modelUpdate").style.display = "none";
      document.getElementById("overlay")?.remove();

      // recargar tabla
      getAllProducts();

    } else {
      console.log("Error al actualizar");
    }

  } catch(error){
    console.error(error);
  }
}





function confirmUpdate(){
  let modal = document.getElementById("modelUpdate");
  let id = modal.getAttribute("data-id");

  updateProduct(id);
}



function tableLoad(product){
//captura del contenedor
  var container=document.getElementById("container");

  //creación de la estructura de la tabla    
    var register=document.createElement("tr");
    var cellId=document.createElement("td");
    var cellTitle=document.createElement("td");
    var cellPrice=document.createElement("td");
    var cellButton=document.createElement("td");
    
    //mostrar los datos en las celdas
    cellId.innerText=product.id;
    cellTitle.innerText=product.title;
    cellPrice.innerText=product.price;

    //botones
    var buttonDelete = document.createElement("button");
    buttonDelete.innerText = "Eliminar";
    buttonDelete.onclick = function() {

    const modal = document.getElementById("modelDelete");

    // 🔥 guardas el id AQUÍ
    modal.setAttribute("data-id", product.id);

    const overlay = document.createElement("div");
    overlay.id = "overlay";

    document.body.appendChild(overlay);

    modal.style.display = "block";

    overlay.onclick = () => {
    modal.style.display = "none";
    overlay.remove();
  };
};

    var buttonUpdate = document.createElement("button");  
    buttonUpdate.innerText = "Editar";
    buttonUpdate.onclick = function () {

    const modal = document.getElementById("modelUpdate");

    modal.setAttribute("data-id", product.id);

  
    document.getElementById("updateName").value = product.title;
    document.getElementById("updatePrice").value = product.price;

    const overlay = document.createElement("div");
    overlay.id = "overlay";
    document.body.appendChild(overlay);

    modal.style.display = "block";

    overlay.onclick = () => {
    modal.style.display = "none";
    overlay.remove();
  };
};

    cellButton.appendChild(buttonUpdate);
    cellButton.appendChild(buttonDelete);
    
    //estructura para agregar los elementos
    register.appendChild(cellId);
    register.appendChild(cellTitle);
    register.appendChild(cellPrice);
    register.appendChild(cellButton);
    container.appendChild(register);  
}