interface Usuario {
	nombre: string;
	edad: number;
	activo: boolean;
	rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
	return usuarios.filter(
		u => u.edad >= 18 && u.activo && u.rol !== "visitante"
	);
}

const usuarios: Usuario[] = [
	{ nombre: "Maria", edad: 25, activo: true, rol: "admin" },
	{ nombre: "Marcos", edad: 18, activo: true, rol: "editor" },
	{ nombre: "Marta", edad: 32, activo: false, rol: "editor" },
	{ nombre: "Kevin", edad: 14, activo: true, rol: "visitante" },
	{ nombre: "Luis", edad: 28, activo: true, rol: "editor" }
];

const usuariosFiltrados = filtrarUsuarios(usuarios);

console.log("Los usuarios válidos son:");
for (const u of usuariosFiltrados) {
	console.log(`- ${u.nombre} (${u.rol})`);
}