interface Producto {
	id: number;
	nombre: string;
	cantidad: number;
	categoria: "alimentos" | "tecnología" | "papelería";
}

function stockBajo(producto: Producto) {
	if (producto.categoria == "alimentos") {
		return producto.cantidad < 20;
	} else if (producto.categoria == "tecnología") {
		return producto.cantidad < 5;
	} else if (producto.categoria == "papelería") {
		return producto.cantidad < 50;
	}
}

const productos: Producto[] = [
	{ id: 1, nombre: "Manzanas", cantidad: 15, categoria: "alimentos" },
	{ id: 2, nombre: "Laptop", cantidad: 10, categoria: "tecnología" },
	{ id: 3, nombre: "Cuadernos", cantidad: 40, categoria: "papelería" },
	{ id: 4, nombre: "Pegamentos", cantidad: 54, categoria: "papelería" }
];

for (const p of productos) {
	console.log(
		`${p.nombre} tiene bajo stock: ${stockBajo(p) ? "Sí" : "No"}`
	);
}