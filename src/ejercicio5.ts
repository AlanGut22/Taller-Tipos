type CambioNombre = {
	tipo: "nombre";
	antiguo: string;
	nuevo: string;
};

type CambioCorreo = {
	tipo: "correo";
	antiguo: string;
	nuevo: string;
};

type CambioContraseña = {
	tipo: "contraseña";
	antiguo: string;
	nuevo: string;
};

type CambioUsuario = CambioNombre | CambioCorreo | CambioContraseña;

function contarCambios(cambios: CambioUsuario[]) {
	const resumen = {
		nombre: 0,
		correo: 0,
		contraseña: 0
	};

	for (const cambio of cambios) {
		if (cambio.tipo === "nombre") {
			resumen.nombre++;
		} else if (cambio.tipo === "correo") {
			resumen.correo++;
		} else if (cambio.tipo === "contraseña") {
			resumen.contraseña++;
		}
	}

	return resumen;
}

const historial: CambioUsuario[] = [
	{ tipo: "nombre", antiguo: "Alan", nuevo: "Gabriel" },
	{ tipo: "correo", antiguo: "alan@gmail.com", nuevo: "alangut@gmail.com" },
	{ tipo: "contraseña", antiguo: "abc321", nuevo: "GFR00" },
	{ tipo: "contraseña", antiguo: "321abd", nuevo: "aaa21b" },
];

const resumen = contarCambios(historial);
console.log(resumen);
