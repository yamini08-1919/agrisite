package com.agrimarket.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.agrimarket.dto.ProductRequest;
import com.agrimarket.dto.ProductResponse;
import com.agrimarket.entity.Product;
import com.agrimarket.entity.User;
import com.agrimarket.repository.ProductRepository;
import com.agrimarket.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;

public String addProduct(ProductRequest request, String email) {

    System.out.println("ADD PRODUCT API HIT");

    User farmer = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("Farmer not found"));

    // VERIFY FARMER APPROVAL
    if (!Boolean.TRUE.equals(farmer.getVerified())) {

        throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Farmer not approved by admin"
        );
    }

    Product product = new Product();

    product.setName(request.getName());
    product.setCategory(request.getCategory());
    product.setPrice(request.getPrice());
    product.setQuantity(request.getQuantity());
    product.setOrganic(request.getOrganic());
    product.setHarvestDate(request.getHarvestDate());
    product.setFarmer(farmer);

    productRepository.save(product);

    return "Product Added Successfully";
}

public List<ProductResponse> getAllProducts() {

    return productRepository.findAll()
            .stream()
            .map(product -> ProductResponse.builder()

                    .id(product.getId())
                    .name(product.getName())
                    .category(product.getCategory())
                    .price(product.getPrice())
                    .quantity(product.getQuantity())
                    .organic(product.getOrganic())
                    .harvestDate(
                            product.getHarvestDate().toString()
                    )
                    .farmerName(
                            product.getFarmer().getName()
                    )

                    .build())

            .toList();
}
public List<ProductResponse> getMyProducts(String email) {

    return productRepository.findByFarmerEmail(email)
            .stream()
            .map(product -> ProductResponse.builder()

                    .id(product.getId())
                    .name(product.getName())
                    .category(product.getCategory())
                    .price(product.getPrice())
                    .quantity(product.getQuantity())
                    .organic(product.getOrganic())
                    .harvestDate(product.getHarvestDate().toString())
                    .farmerName(product.getFarmer().getName())

                    .build())

            .toList();
}

public String updateProduct(Long id,
                            ProductRequest request,
                            String email) {

    Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));

    if (!product.getFarmer().getEmail().equals(email)) {
        throw new RuntimeException("Unauthorized");
    }

    product.setName(request.getName());
    product.setCategory(request.getCategory());
    product.setPrice(request.getPrice());
    product.setQuantity(request.getQuantity());
    product.setOrganic(request.getOrganic());
    product.setHarvestDate(request.getHarvestDate());

    productRepository.save(product);

    return "Product Updated Successfully";
}

public String deleteProduct(Long id, String email) {

    Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));

    if (!product.getFarmer().getEmail().equals(email)) {
        throw new RuntimeException("Unauthorized");
    }

    productRepository.delete(product);

    return "Product Deleted Successfully";
}

public List<ProductResponse> getByCategory(String category) {

    return productRepository.findByCategory(category)
            .stream()
            .map(product -> ProductResponse.builder()

                    .id(product.getId())
                    .name(product.getName())
                    .category(product.getCategory())
                    .price(product.getPrice())
                    .quantity(product.getQuantity())
                    .organic(product.getOrganic())
                    .harvestDate(product.getHarvestDate().toString())
                    .farmerName(product.getFarmer().getName())

                    .build())

            .toList();
}

public List<ProductResponse> getOrganicProducts(Boolean organic) {

    return productRepository.findByOrganic(organic)
            .stream()
            .map(product -> ProductResponse.builder()

                    .id(product.getId())
                    .name(product.getName())
                    .category(product.getCategory())
                    .price(product.getPrice())
                    .quantity(product.getQuantity())
                    .organic(product.getOrganic())
                    .harvestDate(product.getHarvestDate().toString())
                    .farmerName(product.getFarmer().getName())

                    .build())

            .toList();
}
}