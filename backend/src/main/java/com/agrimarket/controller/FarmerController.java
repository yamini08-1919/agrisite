package com.agrimarket.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.agrimarket.dto.FarmerProfileRequest;
import com.agrimarket.dto.ProductRequest;
import com.agrimarket.dto.ProductResponse;
import com.agrimarket.entity.Order;
import com.agrimarket.enums.OrderStatus;
import com.agrimarket.service.FarmerService;
import com.agrimarket.service.OrderService;
import com.agrimarket.service.ProductService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/farmer")
@RequiredArgsConstructor
public class FarmerController {

    private final FarmerService farmerService;
    private final ProductService productService;
    private final OrderService orderService;

    @PostMapping("/profile")
    public String createProfile(
            @RequestBody FarmerProfileRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return farmerService.createProfile(request, email);
    }

    @PostMapping("/products")
    public String addProduct(
            @RequestBody ProductRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return productService.addProduct(request, email);
    }

    @GetMapping("/products/my")
    public List<ProductResponse> myProducts(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return productService.getMyProducts(email);
    }

    @PutMapping("/products/{id}")
    public String updateProduct(
            @PathVariable Long id,
            @RequestBody ProductRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return productService.updateProduct(id, request, email);
    }

    @DeleteMapping("/products/{id}")
    public String deleteProduct(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return productService.deleteProduct(id, email);
    }

    @GetMapping("/orders")
    public List<Order> farmerOrders(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return orderService.getFarmerOrders(email);
    }

        @PutMapping("/orders/{id}/status")
    public String updateOrderStatus(
            @PathVariable Long id,
            @RequestParam OrderStatus status,
            Authentication authentication
    ) {
        String email = authentication.getName();
        return orderService.updateOrderStatus(id, status, email);
    }
}