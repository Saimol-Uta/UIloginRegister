import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.json();

        console.log('Intentando conectar con el backend...', body);

        // Hacer la petición al backend real
        const response = await fetch('http://localhost:3100/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        console.log('Respuesta del backend:', response.status);

        // Verificar si la respuesta tiene contenido
        const text = await response.text();

        console.log('Texto de respuesta:', text);

        // Intentar parsear como JSON, si falla devolver el texto
        let data;
        try {
            data = text ? JSON.parse(text) : {};
        } catch (e) {
            console.error('Error al parsear JSON:', e);
            data = { message: text || 'Error desconocido' };
        }

        // Devolver la respuesta del backend
        return new Response(JSON.stringify(data), {
            status: response.status,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch (error: any) {
        console.error('Error en el proxy de login:', error);
        console.error('Stack:', error.stack);

        return new Response(
            JSON.stringify({
                error: 'Error de conexión con el servidor',
                message: error.message,
                details: 'Asegúrate de que el servidor backend esté corriendo en http://localhost:3100'
            }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    }
};
