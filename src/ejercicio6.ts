interface Calificacion {
	estudianteId: number;
	materia: string;
	categoria: "tareas" | "quices" | "examen";
	nota: number;
}

function calcularPromedioPorCategoria(
	calificaciones: Calificacion[],
	estudianteId: number
): { tareas: number; quices: number; examen: number } {

	const estudiante = calificaciones.filter(c => c.estudianteId === estudianteId);

	const sumas = { tareas: 0, quices: 0, examen: 0 };
	const conteos = { tareas: 0, quices: 0, examen: 0 };

	for (const c of estudiante) {
		sumas[c.categoria] += c.nota;
		conteos[c.categoria]++;
	}

	let promedioTareas: number = 0;
	let promedioQuices: number = 0;
	let promedioExamen: number = 0;

	if (conteos.tareas > 0) {
		promedioTareas = sumas.tareas / conteos.tareas;
	} else {
		promedioTareas = 0;
	}

	if (conteos.quices > 0) {
		promedioQuices = sumas.quices / conteos.quices;
	} else {
		promedioQuices = 0;
	}

	if (conteos.examen > 0) {
		promedioExamen = sumas.examen / conteos.examen;
	} else {
		promedioExamen = 0;
	}

	const promedios = {
		tareas: promedioTareas,
		quices: promedioQuices,
		examen: promedioExamen
	};

	return promedios;
}

const calificaciones: Calificacion[] = [
	{ estudianteId: 1, materia: "Matemáticas", categoria: "tareas", nota: 4.5 },
	{ estudianteId: 1, materia: "Español", categoria: "tareas", nota: 3.5 },
	{ estudianteId: 1, materia: "Ingles", categoria: "quices", nota: 4.0 },
	{ estudianteId: 1, materia: "Religión", categoria: "examen", nota: 4.8 }
];

const promedios = calcularPromedioPorCategoria(calificaciones, 1);
console.log(promedios);