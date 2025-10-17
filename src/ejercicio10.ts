type Pago = { metodo: "tarjeta"; numeroTarjeta: string; cvv: number } | { metodo: "transferencia"; banco: string; numeroCuenta: string }| { metodo: "efectivo" };

function validarPago(pago: Pago): string {
	switch (pago.metodo) {
		case "tarjeta":
			if (pago.numeroTarjeta && pago.cvv) {
				return "Pago con tarjeta válido.";
			} else {
				return "Faltan datos de la tarjeta (número o CVV).";
			}

		case "transferencia":
			if (pago.banco && pago.numeroCuenta) {
				return "Pago por transferencia válido.";
			} else {
				return "Faltan datos de la transferencia (banco o número de cuenta).";
			}

		case "efectivo":
			return "Pago en efectivo válido.";
	}
}

const pago1: Pago = { metodo: "tarjeta", numeroTarjeta: "1234567890123456", cvv: 123 };
const pago2: Pago = { metodo: "transferencia", banco: "Bancolombia", numeroCuenta: "1234567890" };
const pago3: Pago = { metodo: "efectivo" };
const pago4: Pago = { metodo: "tarjeta", numeroTarjeta: "", cvv: 0 };

console.log(validarPago(pago1));
console.log(validarPago(pago2));
console.log(validarPago(pago3));
console.log(validarPago(pago4));
