package redSocial.redSocial.seguridad;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${app.ruta-imagenes}")
    private String rutaImagenes;

    /**
     * Expone las imágenes en http://localhost:8080/imagenes/<archivo>
     * Primero busca en la carpeta compartida (las que sube el admin)
     */
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        Path carpeta = Paths.get(rutaImagenes).toAbsolutePath();

        registry.addResourceHandler("/imagenes/**")
                .addResourceLocations(carpeta.toUri().toString(), "classpath:/recursos/imgs/");
    }
}