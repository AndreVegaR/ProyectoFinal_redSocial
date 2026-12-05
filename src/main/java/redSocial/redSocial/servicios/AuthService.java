package redSocial.redSocial.servicios;


import org.springframework.beans.factory.annotation.Autowired;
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

    public LoginResponseDTO iniciarSesion(LoginRequestDTO requestDTO) {
        Usuario usuario = usuarioService.findByCorreo(requestDTO.getCorreo());
        if (usuario == null || !usuario.getContrasenia().equals(requestDTO.getContrasenia())) {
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
