type Estado = 'pendiente' | "en_progreso" | "finalizada";

interface Tarea {
    id: number;
    descripcion: string;
    estado: Estado;
}

const tareas: Tarea[] = [
    { id: 1, descripcion: "Se debe hacer la tarea de TS", estado: "finalizada" },
    { id: 2, descripcion: "Estudiar TypeScript", estado: "en_progreso" },
    { id: 3, descripcion: "Leer documentación de interfaces", estado: "pendiente" },
];

function obtenerTareasActivas(tareas: Tarea[]): Tarea[] {
    return tareas.filter(tarea => tarea.estado === "pendiente" || tarea.estado === "en_progreso");
}

const tareasActivas = obtenerTareasActivas(tareas);
console.log("Tareas activas:", tareasActivas);
