package redSocial.redSocial.config;

import jakarta.annotation.PostConstruct;
import java.time.LocalDate;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import redSocial.redSocial.model.*;
import redSocial.redSocial.repository.AdministradorRepository;
import redSocial.redSocial.repository.CategoriaRepository;
import redSocial.redSocial.repository.LugarRepository;
import redSocial.redSocial.repository.ResenaRepository;
import redSocial.redSocial.repository.UsuarioRepository;

@Component
public class DataInitializer {

    private final AdministradorRepository administradorRepository;
    private final PasswordEncoder passwordEncoder;
    private final UsuarioRepository usuarioRepository;
    private final LugarRepository lugarRepository;
    private final CategoriaRepository categoriaRepository;
    private final ResenaRepository resenaRepository;

    public DataInitializer(AdministradorRepository administradorRepository,
                           UsuarioRepository usuarioRepository,
                           LugarRepository lugarRepository,
                           PasswordEncoder passwordEncoder,
                           CategoriaRepository categoriaRepository,
                           ResenaRepository resenaRepository) {
        this.administradorRepository = administradorRepository;
        this.passwordEncoder = passwordEncoder;
        this.usuarioRepository = usuarioRepository;
        this.lugarRepository = lugarRepository;
        this.categoriaRepository = categoriaRepository;
        this.resenaRepository = resenaRepository;
    }

    @PostConstruct
    public void inicializar() {
        limpiarBaseDeDatos();
        inicializarAdmin();
        inicializarUsuarios();
        inicializarCategoria();
        inicializarLugares();
        inicializarResenias();
    }

    private void inicializarAdmin() {
        if (administradorRepository.findAdministradorByCorreo("admin@obregondice.com").isEmpty()) {
            Administrador administrador = new Administrador();
            administrador.setNombres("Administrador");
            administrador.setApellidos("Admin");
            administrador.setNickname("Admincito");
            administrador.setFecha_nacimiento(LocalDate.of(2000, 1, 1));
            administrador.setCorreo("admin@obregondice.com");
            administrador.setContrasenia(passwordEncoder.encode("Admin123"));

            administradorRepository.save(administrador);
            System.out.println("Administrador mock creado correctamente.");
        }
    }

    private void inicializarUsuarios() {
        if (usuarioRepository.findAll().isEmpty()) {
            Usuario usuario1 = new Usuario();
            usuario1.setNombres("Juan Leonel");
            usuario1.setApellidos("Bojórquez Terán");
            usuario1.setNickname("leonel_66");
            usuario1.setFecha_nacimiento(LocalDate.of(2000, 1, 1));
            usuario1.setCorreo("juan@email.com");
            usuario1.setContrasenia(passwordEncoder.encode("johnlion"));
            usuario1.setFotoPerfil("gatito.png");
            usuarioRepository.save(usuario1);

            Usuario usuario2 = new Usuario();
            usuario2.setNombres("Gamaliel");
            usuario2.setApellidos("Acuña Mendoza");
            usuario2.setNickname("gamota");
            usuario2.setFecha_nacimiento(LocalDate.of(2000, 1, 1));
            usuario2.setCorreo("gama@email.com");
            usuario1.setFotoPerfil("gamota.png");
            usuario2.setContrasenia(passwordEncoder.encode("soyelgamitaxd"));
            usuarioRepository.save(usuario2);
        }
    }

    private void inicializarLugares() {
        if (lugarRepository.findAll().isEmpty()) {
            Categoria categoria = new Categoria();
            categoria.setNombre("Restaurante");
            categoria = categoriaRepository.save(categoria);

            Direccion direccion = new Direccion();
            direccion.setCalle("Villas del Rey");
            direccion.setColonia("Villas del Rey");
            direccion.setNumero("670");
            direccion.setLatitud("27.4828");
            direccion.setLongitud("-109.9304");

            Lugar lugar1 = new Lugar();
            lugar1.setNombre("Hotdogs el Chapo");
            lugar1.setCategoria(categoria);
            lugar1.setDescripcion("Restaurante de hotdogs y hamburguesas");
            lugar1.setDireccion(direccion);
            lugar1.setImagenUrl("dogos.png");
            lugarRepository.save(lugar1);

            Categoria categoria2 = new Categoria();
            categoria2.setNombre("Decoración");
            categoria2 = categoriaRepository.save(categoria2);

            Lugar lugar2 = new Lugar();
            lugar2.setNombre("La Laguna");
            lugar2.setCategoria(categoria2);
            lugar2.setDescripcion("Lugar para pasear y ver a los patos");
            lugar2.setDireccion(direccion);
            lugar2.setImagenUrl("laguna.png");
            lugarRepository.save(lugar2);
        }
    }

    private void inicializarCategoria() {
        Categoria sinCategoria = categoriaRepository.findByNombreIgnoreCase("Sin categoría");
        if (sinCategoria == null) {
            Categoria categoria = new Categoria();
            categoria.setNombre("Sin categoría");
            categoriaRepository.save(categoria);
        }
    }

    private void inicializarResenias() {
        if (resenaRepository.findAll().isEmpty()) {
            List<Usuario> usuarios = usuarioRepository.findAll();
            List<Lugar> lugares = lugarRepository.findAll();

            if (usuarios.isEmpty() || lugares.isEmpty()) {
                return;
            }

            Usuario u1 = usuarios.get(0);
            Usuario u2 = usuarios.size() > 1 ? usuarios.get(1) : u1;

            Lugar l1 = lugares.get(0);
            Lugar l2 = lugares.size() > 1 ? lugares.get(1) : l1;

            Resena r1 = new Resena();
            r1.setCalificacion(5);
            r1.setTexto("Excelentes dogos y muy buen servicio, totalmente recomendados.");
            r1.setFecha("2026-12-01");
            r1.setEstado(Estado.ACTIVO);
            r1.setUsuario(u1);
            r1.setLugar(l1);
            resenaRepository.save(r1);

            Resena r2 = new Resena();
            r2.setCalificacion(4);
            r2.setTexto("Muy buen sabor y precios accesibles para ir con amigos.");
            r2.setFecha("2026-12-03");
            r2.setEstado(Estado.ACTIVO);
            r2.setUsuario(u2);
            r2.setLugar(l1);
            resenaRepository.save(r2);

            Resena r3 = new Resena();
            r3.setCalificacion(5);
            r3.setTexto("Un lugar muy tranquilo para caminar por la tarde y ver el atardecer.");
            r3.setFecha("2026-12-05");
            r3.setEstado(Estado.ACTIVO);
            r3.setUsuario(u1);
            r3.setLugar(l2);
            resenaRepository.save(r3);
        }
    }

    private void limpiarBaseDeDatos() {
        resenaRepository.deleteAllInBatch();
        lugarRepository.deleteAllInBatch();
        categoriaRepository.deleteAllInBatch();
        usuarioRepository.deleteAllInBatch();
        administradorRepository.deleteAllInBatch();
    }
}