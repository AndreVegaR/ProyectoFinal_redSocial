package redSocial.redSocial.modelos;


import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.*;
import redSocial.redSocial.Enumeradores.Estado;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true, exclude = {"seguidos", "resenas"})
@ToString(exclude = {"seguidos", "resenas"})
@Entity
@Table(name = "usuarios")
@PrimaryKeyJoinColumn(name = "cuenta_id")
public class Usuario extends Cuenta{

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Estado estado = Estado.ACTIVO;

    @Size(max = 255, message = "La URL de la imagen es demasiado larga")
    @Column(name = "fotoPerfil", length = 255)
    private String fotoPerfil;

    @ManyToMany
    @JoinTable(
            name = "usuario_seguidores",
            joinColumns = @JoinColumn(name = "seguidor_id"),
            inverseJoinColumns = @JoinColumn(name = "seguido_id")
    )
    private Set<Usuario> seguidos = new HashSet<>();

    @OneToMany(mappedBy = "usuario", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Resena> resenas = new ArrayList<>();

    // Le agregué esto para las descripciones de perfil que tienen las personas
    // pq vi que no lo tenía cambio añadido el miercoles
    @Size(max = 255, message = "La descripción no puede superar los 255 caracteres")
    @Column(length = 255)
    private String descripcion;

}
