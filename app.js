document.addEventListener("DOMContentLoaded", cargarTareas);
document.getElementById("btnAgregar").addEventListener("click", agregarTarea);
document.getElementById("btnEliminarCompletadas").addEventListener("click", eliminarCompletadas);

function agregarTarea() {
  const input = document.getElementById("nuevaTarea");
  const texto = input.value.trim();

  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    guardarTareas();
  });

  const editarBtn = document.createElement("button");
  editarBtn.textContent = "✏";
  editarBtn.classList.add("edit-btn");
  editarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const nuevoTexto = prompt("Editar tarea:", li.firstChild.textContent);
    if (nuevoTexto) {
      li.firstChild.textContent = nuevoTexto;
      guardarTareas();
    }
  });

  const eliminarBtn = document.createElement("button");
  eliminarBtn.textContent = "🗑";
  eliminarBtn.classList.add("delete-btn");
  eliminarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    guardarTareas();
  });

  li.appendChild(editarBtn);
  li.appendChild(eliminarBtn);
  document.getElementById("listaTareas").appendChild(li);

  input.value = "";
  guardarTareas();
}

function eliminarCompletadas() {
  const completadas = document.querySelectorAll(".completed");
  completadas.forEach(t => t.remove());
  guardarTareas();
}

function guardarTareas() {
  const tareas = [];
  document.querySelectorAll("#listaTareas li").forEach(li => {
    tareas.push({
      texto: li.firstChild.textContent,
      completada: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
  const tareasGuardadas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareasGuardadas.forEach(tarea => {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    if (tarea.completada) li.classList.add("completed");

    li.addEventListener("click", () => {
      li.classList.toggle("completed");
      guardarTareas();
    });

    const editarBtn = document.createElement("button");
    editarBtn.textContent = "✏";
    editarBtn.classList.add("edit-btn");
    editarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const nuevoTexto = prompt("Editar tarea:", li.firstChild.textContent);
      if (nuevoTexto) {
        li.firstChild.textContent = nuevoTexto;
        guardarTareas();
      }
    });

    const eliminarBtn = document.createElement("button");
    eliminarBtn.textContent = "🗑";
    eliminarBtn.classList.add("delete-btn");
    eliminarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      li.remove();
      guardarTareas();
    });

    li.appendChild(editarBtn);
    li.appendChild(eliminarBtn);
    document.getElementById("listaTareas").appendChild(li);
  });
}
