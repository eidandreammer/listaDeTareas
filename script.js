document
  .getElementById("listaDeTareas")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    agregarTarea();
  });

function agregarTarea() {
  let nombreDeLaTarea = document.getElementById("nombreDeLaTarea").value.trim();
  let decicion = document.getElementById("decicion").checked;

  if (!nombreDeLaTarea) {
    alert("Por favor, ingresa el nombre de la tarea.");
    return;
  }

  let li = document.createElement("li");

  li.textContent = nombreDeLaTarea;

  if (decicion) {
    document.getElementById("listaDeTareasCompletadas").appendChild(li);
  } else {
    document.getElementById("listaDeTareasPendientes").appendChild(li);
  }
}
