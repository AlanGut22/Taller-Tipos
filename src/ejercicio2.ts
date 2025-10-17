type Transaccion = {
    monto: number;
    tipo: 'ingreso' | 'egreso';
    categoria: string;
};

function agruparPorTipo(transacciones: Transaccion[]): { ingreso: number; egreso: number } {
    const resultado = { ingreso: 0, egreso: 0 };

    for (const t of transacciones) {
        if (t.tipo === "ingreso") {
            resultado.ingreso += t.monto;
        } else if (t.tipo === "egreso") {
            resultado.egreso += t.monto;
        }
    }

    return resultado;
}

const transacciones: Transaccion[] = [
    { monto: 150000, tipo: "ingreso", categoria: "sueldo" },
    { monto: 200000, tipo: "ingreso", categoria: "venta" },
    { monto: 50000, tipo: "egreso", categoria: "comida" },
    { monto: 130000, tipo: "egreso", categoria: "servicios" },
];

const resultado = agruparPorTipo(transacciones);
console.log(resultado);