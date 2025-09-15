package WDB;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@SpringBootApplication
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@EnableJpaAuditing
@EntityScan("Tables1")
@EnableJpaRepositories("repository1")
@ComponentScan("repository1")
@ComponentScan("RestController1")
@ComponentScan("services1")
@ComponentScan("WDB")
@ComponentScan("config1")
public class WdbApplication {

	public static void main(String[] args) {
		SpringApplication.run(WdbApplication.class, args);
	}


@Bean
public WebMvcConfigurer corsConfigurer1() {
	return new WebMvcConfigurer() {
		@Override
		public void addCorsMappings(CorsRegistry registry) {
			registry.addMapping("/**")
			.allowedMethods("GET","POST","PUT","DELETE","PATCH");
			
		}
	};
}
}