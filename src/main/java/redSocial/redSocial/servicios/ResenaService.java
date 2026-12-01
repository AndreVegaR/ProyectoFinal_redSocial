package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import redSocial.redSocial.Repositorios.ResenaRepository;
import redSocial.redSocial.dtos.ResenaResponseDTO;
import redSocial.redSocial.modelos.Estado;
import redSocial.redSocial.modelos.Resena;

@Service
public class ResenaService {

    @Autowired
    private ResenaRepository resenaRepository;

    // ha de ocupar el id del lugar imagino cdxd
    public List<ResenaResponseDTO> consultarResenas() {

    }
}