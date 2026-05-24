package com.agrimarket.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrimarket.entity.Product;

public interface ProductRepository
        extends JpaRepository<Product, Long> {

    List<Product> findByFarmerEmail(String email);

    List<Product> findByCategory(String category);

    List<Product> findByOrganic(Boolean organic);
}