package com.message.microservice_user.service;


import com.message.microservice_user.entity.Users;
import com.message.microservice_user.repository.UsersRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsersServiceImpl implements UsersService{

    @Autowired
    private UsersRepository usersRepository;

    @Override
    public List<Users> getAllUsers() {
        return (List<Users>) usersRepository.findAll();
    }

    @Override
    public List<Users> getUsersByService(String service) {
        return usersRepository.findAllByService(service);
    }
    @Override
    public Users getUsersById(Long id_user) {
        return usersRepository.findById(id_user).get();
    }

    @Override
    public Users addUsers(Users users) {
        return usersRepository.save(users);
    }

    @Override
    public Users updateUsers(Users users) {
        return usersRepository.save(users);
    }

    @Override
    public String deleteUsers(Users users) {
        usersRepository.delete(users);
        return "user is deleted Successfully for id_user"+users.getId_user();
    }
    @Override
    public Users getUserByUsername(String username) {
        return usersRepository.findByUsername(username);
    }

}
