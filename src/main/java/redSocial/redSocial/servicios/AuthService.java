package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import redSocial.redSocial.dtos.LoginRequestDTO;
import redSocial.redSocial.dtos.LoginResponseDTO;
import redSocial.redSocial.dtos.UsuarioResponseDTO;
import redSocial.redSocial.exceptions.CredencialesInvalidasException;
import redSocial.redSocial.modelos.Usuario;

@Service
public class AuthService {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public LoginResponseDTO iniciarSesion(LoginRequestDTO requestDTO) {
        Usuario usuario = usuarioService.findByCorreo(requestDTO.getCorreo());

        // El primer parámetro es la contraseña sin encriptar (del login)
        // El segundo parámetro es la contraseña encriptada (de la BD)
        if (usuario == null || !passwordEncoder.matches(requestDTO.getContrasenia(), usuario.getContrasenia())) {
            throw new CredencialesInvalidasException("Correo o contraseña incorrectos");
        }

        String token = jwtService.generateToken(usuario.getCorreo());

        UsuarioResponseDTO usuarioDTO = new UsuarioResponseDTO(
                usuario.getId(),
                usuario.getNickname(),
                usuario.getNombres(),
                usuario.getApellidos(),
                usuario.getCorreo(),
                usuario.getFecha_nacimiento()
        );

        return new LoginResponseDTO("Inicio de sesión exitoso", token, usuarioDTO);
    }
}