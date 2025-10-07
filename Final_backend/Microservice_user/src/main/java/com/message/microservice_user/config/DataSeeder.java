package com.message.microservice_user.config;


import com.message.microservice_user.entity.Users;
import com.message.microservice_user.service.PasswordUtils;
import com.message.microservice_user.service.UsersService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {
    private final UsersService usersService;
    private final PasswordUtils passwordUtils;

    public DataSeeder(UsersService usersService, PasswordUtils passwordUtils) {
        this.usersService = usersService;
        this.passwordUtils = passwordUtils;
    }

    @Override
    public void run(String... args) {
        System.out.println("⚡ DataSeeder started");
        if (usersService.getUserByUsername("admin") == null) {
            Users admin = new Users();
            admin.setUsername("admin");
            admin.setPassword(passwordUtils.encryptPassword("admin")); // hashed password
            admin.setIs_admin(true);
            admin.setService("AdminDesk");
            usersService.addUsers(admin);
            System.out.println("✅ Admin user created.");
        } else {
            System.out.println("ℹ️ Admin user already exists.");
        }
    }
}
