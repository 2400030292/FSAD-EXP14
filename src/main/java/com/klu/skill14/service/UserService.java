package com.klu.skill14.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.klu.skill14.entity.User;
import com.klu.skill14.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    public User register(User user) {
        return repo.save(user);
    }

    public User login(User user) {
        User u = repo.findByUsername(user.getUsername());

        if (u != null && u.getPassword().equals(user.getPassword())) {
            return u;
        }

        throw new RuntimeException("Invalid login");
    }

    public User getUser(Long id) {
        return repo.findById(id).orElse(null);
    }
}