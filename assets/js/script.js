let tareas = [
    { id: 16, descripcion: "Hacer las compras", completado: true },
    { id: 60, descripcion: "Estudiar para el desafio", completado: false },
    { id: 24, descripcion: "Sacar a pasear a Mila", completado: false }
];

const listaTareas = document.getElementById("listaTareas");
const totalTareas = document.getElementById("totalTareas");
const tareasRealizadas = document.getElementById("tareasRealizadas");
const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");


btnAgregar.addEventListener("click", () => {
    const texto = inputTarea.value.trim();
    if (texto === "") return alert("Escribe una tarea");

    tareas.push({
        id: Date.now().toString().slice(-2),
        descripcion: texto,
        completado: false
    });

    inputTarea.value = "";
    renderTareas();
});

function renderTareas() {
    listaTareas.innerHTML = "";

    tareas.forEach(tarea => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${tarea.id}</span>
            <span class="tarea-text ${tarea.completado ? "tachado" : ""}">
                ${tarea.descripcion}
            </span>
            <input type="checkbox" ${tarea.completado ? "checked" : ""} 
                onclick="cambiarEstado(${tarea.id})">
            <span class="eliminar" onclick="eliminarTarea(${tarea.id})">✖</span>
        `;

        listaTareas.appendChild(li);
    });

    actualizarContadores();
}

function cambiarEstado(id) {
    const tarea = tareas.find(t => t.id == id);
    tarea.completado = !tarea.completado;
    renderTareas();
}

function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id != id);
    renderTareas();
}

function actualizarContadores() {
    totalTareas.innerText = tareas.length;
    tareasRealizadas.innerText = tareas.filter(t => t.completado).length;
}

renderTareas();
