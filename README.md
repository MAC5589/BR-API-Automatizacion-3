# Library API Automation con Playwright y TypeScript

Proyecto de automatización para la API pública de librería de Rahul Shetty Academy.

Incluye:

- Pruebas funcionales independientes para `Addbook.php`, `GetBook.php` y `DeleteBook.php`.
- Flujo integrado CRUD con dos libros.
- Validación de códigos HTTP.
- Validación de contratos JSON, nombres de propiedades y tipos.
- Validación de tiempo de respuesta menor que el límite configurado.
- Datos únicos generados en tiempo de ejecución.
- Limpieza de datos creados.
- Reportes HTML, JSON y JUnit.
- Implementación con Playwright y TypeScript.

## API evaluada

Base URL predeterminada:

```
https://rahulshettyacademy.com/Library/
```

Endpoints:

| Método | Endpoint | Propósito |
|---|---|---|
| POST | `/Addbook.php` | Agregar libro |
| GET | `/GetBook.php?ID={id}` | Consultar libro |
| POST | `/DeleteBook.php` | Eliminar libro |

## Estrategia de pruebas

### Suites funcionales

Cada endpoint dispone de una suite separada.

#### Agregar libro

- Valida HTTP 200.
- Valida contrato `{ Msg: string, ID: string }`.
- Valida tiempo de respuesta.
- Valida que `ID = isbn + aisle`.
- Valida el comportamiento cuando `aisle` no es numérico.

#### Obtener libro

- Valida HTTP 200.
- Valida que la respuesta sea un arreglo.
- Valida las propiedades `book_name`, `isbn`, `aisle` y `author`.
- Valida los tipos de las propiedades.
- Valida tiempo de respuesta.
- Valida status y mensaje para un ID inexistente.

#### Eliminar libro

- Valida HTTP 200.
- Valida el contrato del mensaje de eliminación.
- Valida tiempo de respuesta.
- Valida status y mensaje para un ID inexistente.

### Suite integrada CRUD

La prueba integrada:

1. Crea dos libros con datos únicos.
2. Consulta ambos libros.
3. Elimina ambos libros.
4. Consulta nuevamente ambos IDs.
5. Confirma que ya no existen.

## Estructura

```
BR-API_Automatizacion-3/
├── src/
│   ├── api/
│   │   └── library.client.ts
│   ├── assertions/
│   │   └── library.assertions.ts
│   ├── config/
│   │   └── env.ts
│   ├── data/
│   │   └── book.factory.ts
│   └── models/
│       └── book.models.ts
├── tests/
│   ├── fixtures/
│   │   └── library.fixture.ts
│   ├── functional/
│   │   ├── add-book.spec.ts
│   │   ├── get-book.spec.ts
│   │   └── delete-book.spec.ts
│   └── integration/
│       └── library-crud.spec.ts
├── .github/
│   └── workflows/
│       └── api-tests.yml
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Requisitos

- Node.js 20 o superior.
- npm 10 o superior.

## Instalación

```bash
npm install
```

Crear el archivo local de variables.

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### Linux o macOS

```bash
cp .env.example .env
```

## Ejecución

Todas las pruebas:

```bash
npm test
```

También puedes ejecutar:

```bash
npm run test:playwright
```

Solo pruebas funcionales:

```bash
npm run test:playwright:functional
```

Solo integración CRUD:

```bash
npm run test:playwright:integration
```

Por endpoint:

```bash
npm run test:playwright:add
npm run test:playwright:get
npm run test:playwright:delete
```

Abrir el reporte HTML:

```bash
npm run report:playwright
```

## Reportes generados

```
reports/playwright/index.html
reports/playwright/results.json
reports/playwright/results.xml
```

## Variables necesarias

| Variable | Valor predeterminado | Descripción |
|---|---:|---|
| `BASE_URL` | URL pública | URL base de la API |
| `MAX_RESPONSE_TIME_MS` | `500` | Límite de respuesta |
| `INVALID_AISLE_STATUS` | `500` | Status para `aisle` inválido |
| `GET_NOT_FOUND_STATUS` | `404` | Status esperado al consultar un ID inexistente |
| `GET_NOT_FOUND_MESSAGE` | Mensaje conocido de la API | Mensaje de consulta inexistente |
| `DELETE_NOT_FOUND_STATUS` | `404` | Status esperado al eliminar un ID inexistente |
| `DELETE_NOT_FOUND_MESSAGE` | `Delete Book operation failed, looks like the book doesnt exists` | Mensaje de eliminación inexistente |

Ejemplo de `.env`:

```env
BASE_URL=https://rahulshettyacademy.com/Library/
MAX_RESPONSE_TIME_MS=500
GET_NOT_FOUND_STATUS=404
GET_NOT_FOUND_MESSAGE=The book by requested bookid / author name does not exists!
DELETE_NOT_FOUND_STATUS=404
DELETE_NOT_FOUND_MESSAGE=Delete Book operation failed, looks like the book doesnt exists
INVALID_AISLE_STATUS=500
```

## Evidencia de datos dinámicos

Los datos se generan en:

```text
src/data/book.factory.ts
```

Ejemplo:

```ts
const unique = `${Date.now()}${Math.floor(Math.random() * 10_000)}`;

const book = {
  name: `Automated Testing Book ${unique}`,
  isbn: `qa${unique}`,
  aisle: `${Math.floor(100000 + Math.random() * 899999)}`,
  author: 'Quality Engineering Team'
};
```

El ID esperado se calcula dinámicamente:

```ts
const expectedId = `${book.isbn}${book.aisle}`;
```

Esto evita colisiones entre ejecuciones y permite correr la suite repetidamente sin depender de datos fijos.

## Manejo y limpieza de datos

- Cada prueba positiva crea su propio libro.
- Las suites funcionales eliminan el libro al terminar.
- La suite integrada elimina los dos libros creados.
- Los IDs inexistentes se generan dinámicamente.
- No existe dependencia entre pruebas.

## Consideración sobre el SLA de 500 ms

El límite se valida estrictamente en cada escenario.

Como el servicio es público y externo, una ejecución puede superar 500 ms por latencia de red, carga del servidor o ubicación geográfica. Esto no debe ocultarse con reintentos porque el fallo representa evidencia de incumplimiento del requisito.

## CI

El proyecto incluye:

```
.github/workflows/api-tests.yml
```

El workflow:

- instala Node.js;
- instala las dependencias;
- ejecuta las pruebas Playwright;
- publica el reporte como artefacto.

## Criterios de calidad aplicados

- Separación entre cliente API, datos, modelos, assertions y pruebas.
- Tipado estricto.
- Datos dinámicos.
- Sin dependencias entre escenarios.
- Validaciones de contrato y negocio.
- Reportes para ejecución local y CI.
- Configuración mediante variables de entorno.
