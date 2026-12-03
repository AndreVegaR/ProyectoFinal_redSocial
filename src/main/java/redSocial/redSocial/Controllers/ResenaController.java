package redSocial.redSocial.Controllers;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import redSocial.redSocial.dtos.ResenaRequestDTO;
import redSocial.redSocial.dtos.ResenaResponseDTO;
import redSocial.redSocial.servicios.ResenaService;

import java.util.List;

@RestController
@RequestMapping("/api/resenas")
public class ResenaController {

    @Autowired
    private ResenaService resenaService;

    @GetMapping
    public List<ResenaResponseDTO> consultarResenas() {
        return resenaService.consultarResenas();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResenaResponseDTO crearResena(@Valid @RequestBody ResenaRequestDTO request) {
        return resenaService.crearResena(request);
    }

    @GetMapping("/feed")
    public List<ResenaResponseDTO> consultarFeed(@RequestAttribute("username") String correo) {
        return resenaService.consultarFeed(correo);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminarResena(@PathVariable Long id,
                               @RequestAttribute("username") String correo) {
        resenaService.eliminarResena(id, correo);
    }
}