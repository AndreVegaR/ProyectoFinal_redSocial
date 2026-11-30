package redSocial.redSocial.servicios;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;

@Service
public class AuthService {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtService jwtService;

    //@PostMapping("/autenticacion")
    //public
}
