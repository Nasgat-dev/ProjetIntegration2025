package com.message.microservice_user.service;



import com.message.microservice_user.entity.Users;

import java.util.List;

public interface UsersService {
    List<Users> getAllUsers();
    List<Users> getUsersByService(String service);
    Users getUsersById(Long id_user);
    Users addUsers(Users users);
    Users updateUsers(Users users);
    String deleteUsers(Users users);
    Users getUserByUsername(String username);
}
