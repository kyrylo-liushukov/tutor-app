package com.liushukov.tutor_bff;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class TutorBffApplication {

	public static void main(String[] args) {
		SpringApplication.run(TutorBffApplication.class, args);
	}
}
