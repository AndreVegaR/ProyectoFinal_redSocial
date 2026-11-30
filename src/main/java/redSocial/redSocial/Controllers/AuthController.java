package redSocial.redSocial.Controllers;


import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Maneja los endpoint de auntenticación
 *
 * manneja el inicio y registro
 *
 *  la ruta base de este proceso es /api/autenticacion
 *
 * @RestController -> responde con un json, ya no con el html
 * @RequestMapping -> es el prefijo de la ruta para todos los métodos.
 */
@RestController
@RequestMapping("/api/autenticacion")
public class AuthController {

    /**
     * Se ocupa acceder a la base de datos para verificar la credencial
     *
     */
}
