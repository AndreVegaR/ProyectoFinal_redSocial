package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import redSocial.redSocial.Repositorios.UsuarioRepository;
import redSocial.redSocial.modelos.Usuario;

@Service
public class UsuarioService {

    @Autowired
    UsuarioRepository usuarioRepository;

    public Usuario findByCorreo(String correo){
        return usuarioRepository.findByCorreo(correo);
    }

}
