package com.message.microservice_user.repository;


import com.message.microservice_user.entity.Users;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository

public interface UsersRepository extends CrudRepository<Users, Long> {
    Users findByUsername(String username);
    List<Users> findAllByService(String service);
}
