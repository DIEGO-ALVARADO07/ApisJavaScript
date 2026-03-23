//función para consulta todos los productos 
async function getAllPosts(){
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/posts", { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  // //conversión de la respuesta en json
  let posts=await response.json();

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
  var container=document.getElementById("container");
    container.innerHTML="";
  //ciclo para mostrar los productos
  posts.forEach(post => {
       tableLoad(post);
});
}

//función para consulta todos los productos 
async function getFindByIdPost(){
  var id=document.getElementById("idFilter").value
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/posts/"+id, { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  //conversión de la respuesta en json
  let post=await response.json();
  console.log(post);

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
      container.innerHTML="";
  tableLoad(post);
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


async function createPost(){

  let namePost = document.getElementById("namePost").value.trim();
  let descriptionPost = document.getElementById("descriptionPost").value.trim();

  if(namePost === "" || descriptionPost === ""){
    alert("Campos vacíos");
    return;
  }

  let post = {
    title: namePost,
    body: descriptionPost
  };

  try{
    let response = await fetch("http://localhost:3000/products", { 
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(post)
    });

    let data = await response.json();

    console.log("Poster creado:", data);

    getAllPosts();

  } catch (error){
    console.error("Error:", error);
  }
}
async function deletePost(id){

  if(!id){
    alert("ID inválido");
    return;
  }

  try {
    let response = await fetch(`http://localhost:3000/posts/${id}`, {
      method: "DELETE"
    });

    if(response.ok){
      console.log("Poster eliminado");
      getAllPosts();
    }

  } catch(error){
    console.error(error);
  }
}


function confirmDelete(){
  let modal = document.getElementById("modelDelete");
  let id = modal.getAttribute("data-id");

  deletePost(id);
}



async function updatePost(id){

  let title = document.getElementById("title").value.trim();
  let description = document.getElementById("description").value.trim();

  // validar
  if(title === "" || description === ""){
    alert("Datos inválidos");
    return;
  }

  let post = {
    title: title,
    body: description
  };

  try {
    let response = await fetch(`http://localhost:3000/products/${id}`, {
      method: "PUT", // 🔥 IMPORTANTE
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(post)
    });

    if(response.ok){
      console.log("Producto actualizado");

      // cerrar modal (opcional)
      document.getElementById("modelUpdate").style.display = "none";
      document.getElementById("overlay")?.remove();

      // recargar tabla
      getAllPosts();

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

  updatePost(id);
}



function tableLoad(post){
//captura del contenedor
  var container=document.getElementById("container");

  //creación de la estructura de la tabla    
    var register=document.createElement("tr");
    var cellId=document.createElement("td");
    var cellTitle=document.createElement("td");
    var cellDescription=document.createElement("td");
    var cellButton=document.createElement("td");
    
    //mostrar los datos en las celdas
    cellId.innerText=post.id;
    cellTitle.innerText=post.title;
    cellDescription.innerText=post.body;

    //botones
    var buttonDelete = document.createElement("button");
    buttonDelete.innerText = "Eliminar";
    buttonDelete.onclick = function() {

    const modal = document.getElementById("modelDelete");

    // 🔥 guardas el id AQUÍ
    modal.setAttribute("data-id", post.id);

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

    modal.setAttribute("data-id", post.id);

  
    document.getElementById("title").value = post.title;
    document.getElementById("description").value = post.body;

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
    register.appendChild(cellDescription);
    register.appendChild(cellButton);
    container.appendChild(register);  
}