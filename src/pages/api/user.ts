import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ request }) => {
    try {
        // Obtener el token del header Authorization
        const authHeader = request.headers.get('Authorization');

        if (!authHeader) {
            return new Response(
                JSON.stringify({ error: 'No se proporcionó token de autenticación' }),
                {
                    status: 401,
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );
        }

        // Hacer la petición al backend real
        const response = await fetch('http://localhost:3100/api/auth/user', {
            method: 'GET',
            headers: {
                'Authorization': authHeader,
                'Content-Type': 'application/json',
            },
        });

        // Verificar si la respuesta tiene contenido
        const text = await response.text();

        // Intentar parsear como JSON, si falla devolver el texto
        let data;
        try {
            data = text ? JSON.parse(text) : {};
        } catch (e) {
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
        console.error('Error en el proxy de usuario:', error);
        return new Response(
            JSON.stringify({
                error: 'Error de conexión con el servidor',
                message: error.message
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
