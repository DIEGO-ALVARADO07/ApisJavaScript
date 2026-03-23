
//función para consulta todos los productos 
async function getAllUsers(){
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/users", { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  // //conversión de la respuesta en json
  let users=await response.json();

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
  var container=document.getElementById("container");
    container.innerHTML="";
  //ciclo para mostrar los productos
  users.forEach(user => {
       tableLoad(user);
});
}

//función para consulta todos los productos 
async function getFindByIdUser(){
  var id=document.getElementById("idFilter").value
  //cabecera de la petición
  let headersList = {
  "Accept": "*/*",
  "User-Agent": "Thunder Client (https://www.thunderclient.com)"
  }
  //petición al servidor
  //fetch("end point del servidor"
  let response = await fetch("http://localhost:3000/users/"+id, { 
    //tipo de petición
    method: "GET",
    //agregar cabecera
    headers: headersList
  });

  //conversión de la respuesta en texto
  // let data = await response.text();
  // console.log(data);

  //conversión de la respuesta en json
  let user=await response.json();
  console.log(user);

  //impresión del resultado en etiqueta p
  // document.getElementById("Result").innerText=data;
      container.innerHTML="";
  tableLoad(user);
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


async function createUsers(){

  let nameUser = document.getElementById("nameUser").value.trim();
  let ageUser = document.getElementById("ageUser");
  let emailUser = document.getElementById("emailUser").value.trim();
  let genderUser = document.getElementById("genderUser").value.trim();


  var AgeUser = parseFloat(ageUser.value);
  if(nameUser === "" || isNaN(AgeUser) || emailUser === ""){
    alert("Campos vacíos");
    return;
  }

  let user = {
    firstName: nameUser,
    age: AgeUser,
    email: emailUser,
    gender: genderUser 
  };

  try{
    let response = await fetch("http://localhost:3000/users", { 
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });

    let data = await response.json();

    console.log("Producto creado:", data);

    getAllProducts();

  } catch (error){
    console.error("Error:", error);
  }
}
async function deleteUser(id){

  if(!id){
    alert("ID inválido");
    return;
  }

  try {
    let response = await fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE"
    });

    if(response.ok){
      console.log("Usuario eliminado");
      getAllUsers();
    }

  } catch(error){
    console.error(error);
  }
}


function confirmDelete(){
  let modal = document.getElementById("modelDelete");
  let id = modal.getAttribute("data-id");

  deleteUser(id);
}



async function updateUser(id){

  let name = document.getElementById("updateName").value.trim();
  let age = parseFloat(document.getElementById("updateAge").value);
  let email = document.getElementById("updateEmail").value.trim();
  let gender = document.getElementById("updateGender").value.trim();

  // validar
  if(name === "" || isNaN(age) || email === "" || gender === ""){
    alert("Datos inválidos");
    return;
  }

  let user = {
    firstName: name,
    age: age,
    email: email,
    gender: gender
  };

  try {
    let response = await fetch(`http://localhost:3000/users/${id}`, {
      method: "PUT", // 🔥 IMPORTANTE
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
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

  updateUser(id);
}



function tableLoad(user){
//captura del contenedor
  var container=document.getElementById("container");

  //creación de la estructura de la tabla    
    var register=document.createElement("tr");
    var cellId=document.createElement("td");
    var cellFirstName=document.createElement("td");
    var cellAge=document.createElement("td");
    var cellEmail=document.createElement("td");
    var cellGender=document.createElement("td");
    var cellButton=document.createElement("td");
    
    //mostrar los datos en las celdas
    cellId.innerText=user.id;
    cellFirstName.innerText=user.firstName;
    cellAge.innerText=user.age;
    cellEmail.innerText=user.email;
    cellGender.innerText=user.gender;

    //botones
    var buttonDelete = document.createElement("button");
    buttonDelete.innerText = "Eliminar";
    buttonDelete.onclick = function() {

    const modal = document.getElementById("modelDelete");

    // 🔥 guardas el id AQUÍ
    modal.setAttribute("data-id", user.id);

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

    modal.setAttribute("data-id", user.id);

  
    document.getElementById("updateName").value = user.firstName;
    document.getElementById("updateAge").value = user.age;
    document.getElementById("updateEmail").value = user.email;
    document.getElementById("updateGender").value = user.gender;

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
    register.appendChild(cellFirstName);
    register.appendChild(cellAge);
    register.appendChild(cellEmail);
    register.appendChild(cellGender);
    register.appendChild(cellButton);
    container.appendChild(register);  
}