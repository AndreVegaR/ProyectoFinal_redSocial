package redSocial.redSocial.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import redSocial.redSocial.dtos.LugarResponseDTO;
import redSocial.redSocial.dtos.ResenaResponseDTO;
import redSocial.redSocial.servicios.LugarService;
import redSocial.redSocial.servicios.ResenaService;

import java.util.List;

@RestController
@RequestMapping("/api/lugares")
public class LugarController {

    @Autowired
    private LugarService lugarService;

    @Autowired
    private ResenaService resenaService;

    @GetMapping
    public ResponseEntity<List<LugarResponseDTO>> consultarLugares(
            @RequestParam(required = false) String busqueda,
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(required = false) String calificacion) {
        return ResponseEntity.ok(lugarService.listarLugares(busqueda, categoriaId, calificacion));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LugarResponseDTO> consultarLugar(@PathVariable Long id) {
        return ResponseEntity.ok(lugarService.buscarPorId(id));
    }

    @GetMapping("/{id}/resenas")
    public ResponseEntity<List<ResenaResponseDTO>> consultarResenas(@PathVariable Long id) {
        return ResponseEntity.ok(resenaService.consultarPorLugar(id));
    }
}
