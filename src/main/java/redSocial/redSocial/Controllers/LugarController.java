package redSocial.redSocial.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import redSocial.redSocial.dtos.LugarResponseDTO;
import redSocial.redSocial.servicios.LugarService;

import java.util.List;

@RestController
@RequestMapping("/api/lugares")
public class LugarController {

    @Autowired
    private LugarService lugarService;

    @GetMapping
    public ResponseEntity<List<LugarResponseDTO>> consultarLugares(@RequestParam(required = false) String busqueda) {
        return ResponseEntity.ok(lugarService.listarLugares(busqueda));
    }
}
