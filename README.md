# ObregonDice — Administrador

Panel de administración de ObregonDice. Permite gestionar lugares, categorías y usuarios, y consultar métricas de la plataforma.

Diseño en Figma: https://www.figma.com/design/ed0CYRK3cxmSPCDXn03mJg/ObregonDice?node-id=0-1&t=bkHu7naL9RnKtTSI-0

## Requisitos previos

- JDK 17 o superior
- MySQL 8.0
- Git
- IntelliJ IDEA (recomendado) o cualquier IDE con soporte para Maven

## Configuración del entorno

1. Clonar el repositorio y cambiarse a la rama de administrador:
   ```bash
   git clone <url-del-repositorio>
   git checkout <rama-administrador>
   ```
2. Tener MySQL corriendo en `localhost:3306`. Revisa el usuario y la contraseña en `src/main/resources/application.properties` y ajústalos si es necesario.
3. No hace falta crear la base: `obregon_dice` se crea sola al ejecutar el proyecto.
4. **Debe existir un usuario administrador** para poder entrar al panel. Si no existe, créalo con:
   ```sql
   USE obregon_dice;

   INSERT IGNORE INTO cuentas (nombre_completo, apellidos, nickname, fecha_nacimiento, correo, password)
   VALUES ('Administrador', 'Admin', 'Admincito', '2000-01-01', 'admin@obregondice.com',
           '$2b$10$McNp1.zHfbRth1M7U.NKdukmaQzdDiI/K34BszV0yAxWfl8vOpPUO');

   INSERT IGNORE INTO administradores (cuenta_id)
   SELECT id FROM cuentas WHERE correo = 'admin@obregondice.com';
   ```
5. **Debe existir la categoría "Sin categoría"** (con acento). Se usa para reasignar los lugares cuando se elimina una categoría. Si no existe, créala con:
   ```sql
   USE obregon_dice;
   INSERT IGNORE INTO categorias (nombre) VALUES ('Sin categoría');
   ```

## Ejecución

Este proyecto usa Thymeleaf, así que el backend y el frontend se ejecutan juntos.

Ejecuta `RedSocialApplication.java` desde el IDE, o desde la terminal:
```bash
./mvnw spring-boot:run
```
Después entra a `http://localhost:8080/admin/inicio-sesion`.

> Si también corres el proyecto de usuarios, ejecuta solo uno a la vez, porque los dos usan el puerto 8080.

## Credenciales de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@obregondice.com | Admin123 |

## Tecnologías

- Java 17 y Spring Boot
- Spring Data JPA (Hibernate)
- Spring Security (cifrado de contraseñas con BCrypt)
- Thymeleaf
- MySQL
- HTML, CSS y JavaScript
- Lombok

## Estructura del proyecto

```
src/main/java/redSocial/redSocial/
├── controller/      Controladores (rutas de las páginas)
├── service/         Lógica de negocio
├── repository/      Acceso a la base de datos (JPA)
├── model/           Entidades
├── dtos/            Objetos de transferencia
├── adapters/        Conversión entre DTOs y entidades
└── config/          Seguridad, configuración web y datos iniciales

src/main/resources/
├── templates/       Vistas Thymeleaf
├── styles/          Hojas de estilo
├── recursos/        Imágenes e íconos
└── application.properties
```
