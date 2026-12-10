# ObregonDice — Usuarios

Red social para descubrir y reseñar lugares de Ciudad Obregón. Esta rama contiene la API REST (backend) y las páginas HTML/JS (frontend) para los usuarios.

Diseño en Figma: https://www.figma.com/design/ed0CYRK3cxmSPCDXn03mJg/ObregonDice?node-id=0-1&t=bkHu7naL9RnKtTSI-0

## Requisitos previos

- JDK 21
- MySQL 8.0
- Git
- IntelliJ IDEA (recomendado) o cualquier IDE con soporte para Maven
- Postman (opcional, para probar la API)

## Configuración del entorno

1. Clonar el repositorio:
   ```bash
   git clone <url-del-repositorio>
   ```
2. Tener MySQL corriendo en `localhost:3306` con un usuario `admin` y contraseña `admin`.
   Si usas otro usuario, cámbialo en `src/main/resources/application.properties`.
3. No hace falta crear la base: `obregon_dice` se crea sola al ejecutar el proyecto.
4. Debe existir la categoría **"Sin categoría"** (con acento). Si no existe, créala con:
   ```sql
   USE obregon_dice;
   INSERT IGNORE INTO categorias (nombre) VALUES ('Sin categoría');
   ```

## Ejecución

**Backend**

Ejecuta `RedSocialApplication.java` desde el IDE, o desde la terminal:
```bash
./mvnw spring-boot:run
```
La API queda en `http://localhost:8080/api`.

**Frontend**

Con el backend corriendo, abre `src/main/resources/templates/inicio-sesion.html` en el navegador desde IntelliJ (clic derecho → *Open In → Browser*).

**Postman (opcional)**

Importa `ObregonDice.postman_collection.json` en Postman (Ctrl + O) para probar los endpoints.

## Credenciales de prueba

| Correo | Contraseña |
|---|---|
| mafer@email.com | Usuario123 |
| carlos@email.com | Usuario123 |

También puedes crear una cuenta nueva desde la página de registro.

## Tecnologías

- Java 21 y Spring Boot
- Spring Data JPA (Hibernate)
- MySQL
- JWT para la autenticación
- HTML, CSS y JavaScript
- Lombok
- Postman

## Estructura del proyecto

```
src/main/java/redSocial/redSocial/
├── Controllers/     Endpoints de la API REST
├── servicios/       Lógica de negocio
├── Repositorios/    Acceso a la base de datos (JPA)
├── modelos/         Entidades
├── dtos/            Objetos de petición y respuesta
├── Enumeradores/    Enums (Estado)
├── seguridad/       Filtro JWT y configuración
└── exceptions/      Manejo de errores

src/main/resources/
├── templates/       Páginas HTML
├── js/              Lógica del frontend (páginas y servicios)
├── styles/          Hojas de estilo
├── recursos/        Imágenes e íconos
└── application.properties
```
