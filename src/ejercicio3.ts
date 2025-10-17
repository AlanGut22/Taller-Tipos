type NotificacionEmail = {
    tipo: 'email';
    destinatario: string;
    asunto: string;
    cuerpo: string;
};

type NotificacionSMS = {
    tipo: 'sms';
    numeroTelefono: string;
    mensaje: string;
};

type NotificacionPush = {
    tipo: 'push';
    dispositivoId: string;
    titulo: string;
    mensaje: string;
};

type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;

function enviarNotificacion(n: Notificacion): void {
    switch (n.tipo) {
        case 'email':
            console.log(`Enviando email a ${n.destinatario}`);
            console.log(`Asunto: ${n.asunto}`);
            console.log(`Cuerpo: ${n.cuerpo}`);
            break;

        case 'sms':
            console.log(`\nEnviando SMS al número ${n.numeroTelefono}`);
            console.log(`Mensaje: ${n.mensaje}`);
            break;

        case 'push':
            console.log(`\nEnviando notificación Push a dispositivo ${n.dispositivoId}`);
            console.log(`Título: ${n.titulo}`);
            console.log(`Mensaje: ${n.mensaje}`);
            break;
    }
}

const email: Notificacion = {
    tipo: 'email',
    destinatario: 'usuario@gmail.com',
    asunto: 'Bienvenido',
    cuerpo: 'Gracias por registrarte.'
};

const sms: Notificacion = {
    tipo: 'sms',
    numeroTelefono: '318 7454534',
    mensaje: 'Tu factura esta disponible'
};

const push: Notificacion = {
    tipo: 'push',
    dispositivoId: 'Samsung',
    titulo: 'Nueva oferta en el éxito',
    mensaje: 'Descuento del 50% en celulares de la marca Samsung'
};

enviarNotificacion(email);
enviarNotificacion(sms);
enviarNotificacion(push);