package redSocial.redSocial.servicios;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.server.ResponseStatusException;
import redSocial.redSocial.dtos.LoginRequestDTO;
import redSocial.redSocial.dtos.LoginResponseDTO;
import redSocial.redSocial.dtos.UsuarioResponseDTO;
import redSocial.redSocial.modelos.Usuario;

@Service
public class AuthService {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private JwtService jwtService;

    public LoginResponseDTO iniciarSesion(LoginRequestDTO requestDTO){
        Usuario usuario = usuarioService.findByCorreo(requestDTO.getCorreo());

        if (!usuario.getContrasenia().equals(requestDTO.getContrasenia())) {
            //excepcion personalizada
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
