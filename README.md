# Proyecto Final - API de tienda

API REST desarrollada con Node.js y Express para gestionar productos, consultar categorías y registrar/iniciar sesión de usuarios. Los productos y usuarios se almacenan en Cloud Firestore.

## Tecnologías

- Node.js con módulos ES (`"type": "module"`).
- Express y CORS.
- Firebase Firestore.
- `bcryptjs` para guardar contraseñas con hash.
- `jsonwebtoken` para emitir y validar tokens JWT.
- `dotenv` para cargar la configuración desde `.env`.
- pnpm o npm para instalar dependencias y ejecutar los scripts.

## Estructura del proyecto

```text
index.js
src/
  config/
    firebase.js
  controller/
    auth-controller.js
    categorias-controller.js
    products-controller.js
  middlewares/
    auth-middleware.js
  models/
    auth-models.js
    categorias-models.js
    products-models.js
  routes/
    auth-router.js
    categorias-router.js
    products-router.js
```

El proyecto separa las rutas HTTP, los controladores (validación y respuestas), los modelos (acceso a datos) y la configuración de Firebase.

## Pasos de desarrollo cubiertos

1. **Inicialización del proyecto:** se configuró Node.js para usar módulos ES y se añadieron las dependencias de Express, Firebase, bcrypt, JWT, CORS y dotenv.
2. **Servidor Express:** `index.js` configura JSON, CORS y el registro básico de solicitudes. La API escucha en el puerto `3000`.
3. **Organización por módulos:** se crearon rutas, controladores y modelos separados para autenticación, categorías y productos.
4. **Categorías:** se incorporó una lista estática de categorías: stickers, agendas y fotoimanes.
5. **Firestore:** se conectó Firebase y se implementaron operaciones para leer, crear, actualizar y eliminar productos. Los productos se guardan en la colección `productos`.
6. **Autenticación:** el registro valida los datos, comprueba si el email ya existe y guarda la contraseña con bcrypt en la colección `usuarios`. El inicio de sesión compara el hash y emite un JWT válido por una hora.
7. **Rutas protegidas:** el middleware `authenticateToken` valida el token Bearer antes de permitir crear, actualizar o eliminar productos.

## Requisitos

- Node.js.
- npm (incluido con Node.js) o pnpm.
- Un proyecto Firebase con Cloud Firestore configurado.

## Instalación y configuración

Desde la carpeta raíz del proyecto:

1. Instala las dependencias con el gestor que prefieras:

   ```powershell
   pnpm install
   ```

   O con npm:

   ```powershell
   npm install
   ```

   El repositorio incluye archivos de lock para ambos gestores. Se recomienda usar el mismo gestor durante todo el desarrollo para evitar diferencias entre instalaciones.

2. Crea tu archivo local de configuración a partir de la plantilla:

   ```powershell
   Copy-Item .envexample .env
   ```

3. Completa `.env` con la configuración de tu aplicación Firebase y define un secreto privado para firmar los JWT:

   ```env
   FIREBASE_API_KEY=...
   FIREBASE_AUTH_DOMAIN=...
   FIREBASE_PROJECT_ID=...
   FIREBASE_STORAGE_BUCKET=...
   FIREBASE_MESSAGING_SENDER_ID=...
   FIREBASE_APP_ID=...
   JWT_SECRET=...
   ```

   Los valores `FIREBASE_*` se obtienen de la configuración de la aplicación Firebase. `JWT_SECRET` debe ser un valor aleatorio y mantenerse privado. No compartas ni subas `.env` al repositorio; está excluido por `.gitignore`.

4. Asegúrate de que Firestore esté habilitado y de que las reglas de seguridad permitan las operaciones que necesita la aplicación. La API utiliza el SDK cliente de Firebase, por lo que las reglas de Firestore también aplican a sus solicitudes.

## Ejecutar el servidor

Modo desarrollo, con reinicio al detectar cambios:

```powershell
pnpm dev
```

También puedes usar npm:

```powershell
npm run dev
```

Modo normal:

```powershell
pnpm start
```

O con npm:

```powershell
npm start
```

La API queda disponible en `http://localhost:3000`. La ruta raíz `GET /` devuelve un mensaje de estado.

## Endpoints

Todas las rutas están bajo `http://localhost:3000`.

### Categorías

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/categorias` | Devuelve la lista estática de categorías. |

### Productos

| Método | Ruta | Descripción | Autenticación |
| --- | --- | --- | --- |
| `GET` | `/api/productos` | Lista productos. | No |
| `GET` | `/api/productos?categoriaId=1` | Filtra por identificador de categoría. | No |
| `GET` | `/api/productos/:id` | Obtiene un producto por su ID. | No |
| `POST` | `/api/productos` | Crea un producto. | Bearer token |
| `PUT` | `/api/productos/:id` | Actualiza un producto. | Bearer token |
| `DELETE` | `/api/productos/:id` | Elimina un producto. | Bearer token |

El cuerpo de `POST` y `PUT` debe incluir `nombre`, `precio`, `stock` y `categoriaId`. Ejemplo:

```json
{
  "nombre": "Agenda",
  "precio": 12000,
  "stock": 10,
  "categoriaId": 2
}
```

Para las rutas protegidas, envía el token obtenido al iniciar sesión:

```http
Authorization: Bearer <token>
```

### Autenticación

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Registra un usuario si el email no existe. La contraseña debe tener al menos 6 caracteres. |
| `POST` | `/api/auth/login` | Valida las credenciales y devuelve un JWT. |

Ejemplo de registro o inicio de sesión:

```json
{
  "email": "persona@example.com",
  "password": "mi-clave-segura"
}
```

El registro responde con el ID y email del usuario; la contraseña no se devuelve. Si el email ya está registrado, responde con `409 Conflict`. El inicio de sesión devuelve `{ "token": "..." }`. Usa ese valor como Bearer token para las rutas protegidas.

## Notas sobre la implementación actual

- Las categorías están definidas en el código y no se almacenan en Firestore.
- La búsqueda de email compara el valor recibido con Firestore; usa el mismo formato de email al registrar e iniciar sesión.
- El endpoint de inicio de sesión y las rutas de productos protegidas requieren `JWT_SECRET` definido en `.env`.
- El script `pnpm test` todavía no ejecuta una suite de pruebas automatizadas.
