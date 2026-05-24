package com.agrimarket.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrimarket.entity.Order;

public interface OrderRepository
        extends JpaRepository<Order, Long> {

    List<Order> findByCustomerEmail(String email);

    List<Order> findByProductFarmerEmail(String email);
}