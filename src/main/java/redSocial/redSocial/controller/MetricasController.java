package redSocial.redSocial.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import redSocial.redSocial.model.Usuario;
import redSocial.redSocial.service.LugarService;
import redSocial.redSocial.service.ResenaService;
import redSocial.redSocial.service.UsuarioService;

import java.util.List;

@Controller
@RequestMapping("/admin/panelMetricas")
public class MetricasController {

    @Autowired
    private LugarService lugarService;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private ResenaService resenaService;

    @GetMapping
    public String mostrarMetricas(
            @RequestParam(name = "buscador", required = false) String buscador,
            Model model) {

        List<Usuario> usuarios = (buscador != null && !buscador.isBlank())
                ? usuarioService.consultarUsuariosNickname(buscador)
                : usuarioService.consultarUsuariosActivos();

        model.addAttribute("lugares", lugarService.obtenerLugaresMasResenados());
        model.addAttribute("usuarios", usuarios);
        model.addAttribute("totalResenas", resenaService.contarResenasActivas());
        model.addAttribute("promedioGeneral", resenaService.obtenerPromedioGeneral());
        model.addAttribute("busquedaActual", buscador);

        return "metricas";
    }
}