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
@RequestMapping("/admin/metricas")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private LugarService lugarService;

    @Autowired
    private ResenaService resenaService;

    @GetMapping
    public String listarUsuarios(
            @RequestParam(name = "buscador", required = false) String nickname,
            Model model) {

        List<Usuario> usuarios = (nickname != null && !nickname.isBlank())
                ? usuarioService.consultarUsuariosNickname(nickname)
                : usuarioService.consultarUsuariosActivos();

        model.addAttribute("usuarios", usuarios);
        model.addAttribute("lugares", lugarService.obtenerLugaresMasResenados());
        model.addAttribute("totalResenas", resenaService.contarResenasActivas());
        model.addAttribute("promedioGeneral", resenaService.obtenerPromedioGeneral());
        model.addAttribute("busquedaActual", nickname);

        return "metricas";
    }

    @PostMapping("/{id}/deshabilitar")
    public String deshabilitarUsuario(@PathVariable Long id) {
        usuarioService.deshabilitarUsuario(id);
        return "redirect:/admin/metricas";
    }

    @PostMapping("/{id}/habilitar")
    public String habilitarUsuario(@PathVariable Long id) {
        usuarioService.habilitarUsuario(id);
        return "redirect:/admin/metricas";
    }
}