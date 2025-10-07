package com.message.microservice_msg;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;

@SpringBootApplication
public class MicroserviceMsgApplication {

    public static void main(String[] args) {
        SpringApplication.run(MicroserviceMsgApplication.class, args);
    }

}
