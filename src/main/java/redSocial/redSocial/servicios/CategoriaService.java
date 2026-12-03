package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import redSocial.redSocial.Repositorios.CategoriaRepository;
import redSocial.redSocial.dtos.CategoriaDTO;
import redSocial.redSocial.modelos.Categoria;

import java.util.ArrayList;
import java.util.List;

@Service
public class CategoriaService {

    @Autowired
    private CategoriaRepository categoriaRepository;

    public List<CategoriaDTO> consultarCategorias() {
        List<CategoriaDTO> lista = new ArrayList<>();
        for (Categoria c : categoriaRepository.findAll()) {
            lista.add(new CategoriaDTO(c.getId(), c.getNombre()));
        }
        return lista;
    }
}