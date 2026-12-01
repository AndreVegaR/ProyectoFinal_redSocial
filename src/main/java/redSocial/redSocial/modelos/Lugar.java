package redSocial.redSocial.modelos;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "lugares")
public class Lugar {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
}
