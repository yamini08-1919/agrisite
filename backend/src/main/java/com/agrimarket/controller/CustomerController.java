package com.agrimarket.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.agrimarket.dto.OrderRequest;
import com.agrimarket.entity.Order;
import com.agrimarket.service.OrderService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
public class CustomerController {

    private final OrderService orderService;

    @PostMapping("/orders")
    public String placeOrder(
            @RequestBody OrderRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return orderService.placeOrder(request, email);
    }

    @GetMapping("/orders/my")
    public List<Order> myOrders(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return orderService.getMyOrders(email);
    }
}