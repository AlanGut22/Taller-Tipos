type Unidad = "cm" | "m" | "km" | "in" | "ft";

function convertirUnidad(valor: number, origen: Unidad, convertir: Unidad): number | string {
	if (valor < 0) {
		return "El valor no puede ser negativo.";
	}

	let valorEnMetros: number;

	switch (origen) {
		case "cm":
			valorEnMetros = valor / 100;
			break;
		case "m":
			valorEnMetros = valor;
			break;
		case "km":
			valorEnMetros = valor * 1000;
			break;
		case "in":
			valorEnMetros = valor * 0.0254;
			break;
		case "ft":
			valorEnMetros = valor * 0.3048;
			break;
	}

	switch (convertir) {
		case "cm":
			return valorEnMetros * 100;
		case "m":
			return valorEnMetros;
		case "km":
			return valorEnMetros / 1000;
		case "in":
			return valorEnMetros / 0.0254;
		case "ft":
			return valorEnMetros / 0.3048;
	}
}

console.log(convertirUnidad(100, "cm", "m"));
console.log(convertirUnidad(2, "km", "m"));
console.log(convertirUnidad(10, "ft", "in"));
console.log(convertirUnidad(5, "m", "ft"));
