package com.agrimarket.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.agrimarket.dto.AdminDashboardResponse;
import com.agrimarket.dto.CategoryRequest;
import com.agrimarket.entity.Category;
import com.agrimarket.entity.User;
import com.agrimarket.enums.Role;
import com.agrimarket.repository.CategoryRepository;
import com.agrimarket.repository.OrderRepository;
import com.agrimarket.repository.ProductRepository;
import com.agrimarket.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final CategoryRepository categoryRepository;

    public AdminDashboardResponse getDashboard() {

        return AdminDashboardResponse.builder()
                .totalUsers(userRepository.count())
                .totalFarmers(userRepository.countByRole(Role.FARMER))
                .totalCustomers(userRepository.countByRole(Role.CUSTOMER))
                .totalProducts(productRepository.count())
                .totalOrders(orderRepository.count())
                .build();
    }

    public List<User> getAllUsers() {

        return userRepository.findAll();
    }

    public List<User> getFarmers() {

        return userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.FARMER)
                .toList();
    }

    public String approveFarmer(Long id) {

        User farmer = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Farmer not found"));

        farmer.setVerified(true);

        userRepository.save(farmer);

        return "Farmer Approved Successfully";
    }

    public String addCategory(CategoryRequest request) {

        if (categoryRepository.findByName(request.getName()).isPresent()) {

            throw new RuntimeException("Category already exists");
        }

        Category category = Category.builder()
                .name(request.getName())
                .description(request.getDescription())
                .build();

        categoryRepository.save(category);

        return "Category Added Successfully";
    }

    public List<Category> getAllCategories() {

        return categoryRepository.findAll();
    }

    public String deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Category not found"));

        categoryRepository.delete(category);

        return "Category Deleted Successfully";
    }
}