package com.message.microservice_user.controller;


import com.message.microservice_user.dto.LoginRequest;
import com.message.microservice_user.entity.Users;
import com.message.microservice_user.service.PasswordUtils;
import com.message.microservice_user.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class UsersController {
    @Autowired
    private UsersService usersService;

    @Autowired
    private PasswordUtils passwordUtils;

    //   GET ALL USERS   //
    @GetMapping("/users")
    public ResponseEntity<List<Users>> getAllUsers(){
        return ResponseEntity.ok(usersService.getAllUsers());
    }

    //   GET USER BY ID   //
    @GetMapping("/users/{id_user}")
    public ResponseEntity<Users> getUserById(@PathVariable(value="id_user") Long id_user){
        return ResponseEntity.ok(usersService.getUsersById(id_user));
    }

    //   GET ALL USERS IN A SERVICE  //
    @GetMapping("/users/service/{service}")
    public ResponseEntity<List<Users>> getUsersByService(@PathVariable("service") String service) {
        return ResponseEntity.ok(usersService.getUsersByService(service));
    }
    //   CREATE USER   //
    @PostMapping("/users")
    public ResponseEntity<Users> createUser(@RequestBody Users users){
        String encryptedPassword = passwordUtils.encryptPassword(users.getPassword());
        users.setPassword(encryptedPassword);
        return ResponseEntity.ok(usersService. addUsers(users));
    }

    //   UPDATE BY ID  //
    @PatchMapping("/users/{id_user}")
    public ResponseEntity<Users> updateUser(@RequestBody Users updatedUser, @PathVariable(value = "id_user") Long id_user) {
        Users userUpdated = usersService.getUsersById(id_user);

        if (userUpdated != null) {
            userUpdated.setUsername(updatedUser.getUsername());
            userUpdated.setService(updatedUser.getService());
            userUpdated.setIs_admin(updatedUser.getIs_admin());

            if (!passwordUtils.matches(updatedUser.getPassword(), userUpdated.getPassword())) {

                String encryptedPassword = passwordUtils.encryptPassword(updatedUser.getPassword());
                userUpdated.setPassword(encryptedPassword);
            } else {

                userUpdated.setPassword(userUpdated.getPassword());
            }

            return ResponseEntity.ok(usersService.updateUsers(userUpdated));
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    //   DELETE BY ID //
    @DeleteMapping("/users/{id_user}")
    public ResponseEntity<String> updateUser(@PathVariable(value="id_user") Long id_user){
        Users userUpdated=usersService.getUsersById(id_user);
        String deleteMsg=null;
        if (userUpdated!=null){
            deleteMsg=usersService.deleteUsers(userUpdated);
        }
        return ResponseEntity.ok(deleteMsg);
    }

    //   LOGIN   //
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest) {
        Users user = usersService.getUserByUsername(loginRequest.getUsername());

        if (user == null || !passwordUtils.matches(loginRequest.getPassword(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }

        // hide password
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }

    // Communication test width other service
    @GetMapping("/test")
    public String getMicroserviceMsg() {
        return "Microservice USER";
    }


}
