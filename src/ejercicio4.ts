interface CampoFormulario {
    nombre: string;
    tipo: "texto" | "numero" | "email";
    valor: string | number;
}

function validarCampos(campos: CampoFormulario[]): string[] {
    const invalidos: string[] = [];

    for (const campo of campos) {
        if (campo.tipo === "texto") {
            const valor = String(campo.valor);
            if (valor.length === 0) {
                invalidos.push(campo.nombre);
            }
        }

        if (campo.tipo === "numero") {
            const numero = Number(campo.valor);
            if (isNaN(numero)) {
                invalidos.push(campo.nombre);
            }
        }

        if (campo.tipo === "email") {
            const valor = String(campo.valor);
            if (!valor.includes("@") || !valor.includes(".")) {
                invalidos.push(campo.nombre);
            }
        }
    }

    return invalidos;
}

const formulario: CampoFormulario[] = [
    { nombre: 'nombreUsuario', tipo: 'texto', valor: 'Juan' },
    { nombre: 'edad', tipo: 'numero', valor: 25 },
    { nombre: 'correo', tipo: 'email', valor: 'juan@gmail.com' },
    { nombre: 'nombre', tipo: 'texto', valor: '' },
    { nombre: 'telefono', tipo: 'numero', valor: 'telefono' },
    { nombre: 'correo2', tipo: 'email', valor: 'juan@gmailcom' }
];

const camposInvalidos = validarCampos(formulario);
console.log(camposInvalidos);