package com.agrimarket.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.agrimarket.dto.ProductResponse;
import com.agrimarket.service.FarmerService;
import com.agrimarket.service.ProductService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final ProductService productService;
    private final FarmerService farmerService;

    @GetMapping("/products")
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/products/category/{category}")
    public List<ProductResponse> byCategory(
            @PathVariable String category
    ) {

        return productService.getByCategory(category);
    }

    @GetMapping("/products/organic/{organic}")
    public List<ProductResponse> organicProducts(
            @PathVariable Boolean organic
    ) {

        return productService.getOrganicProducts(organic);
    }

@GetMapping("/farmers/{id}")
public Map<String, Object> getFarmer(
        @PathVariable Long id
) {

    return farmerService.getFarmerWithProfile(id);
}
}