package com.mystreet;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

/**
 * Main application class for MyStreeT - Sneaker Shopping Application
 */
@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.mystreet.repository")
public class MyStreetApplication {

    public static void main(String[] args) {
        SpringApplication.run(MyStreetApplication.class, args);
    }
}
