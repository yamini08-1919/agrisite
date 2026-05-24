package com.agrimarket.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrimarket.entity.User;
import com.agrimarket.enums.Role;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    long countByRole(Role role);
}