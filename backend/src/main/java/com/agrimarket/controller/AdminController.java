package com.agrimarket.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.agrimarket.dto.AdminDashboardResponse;
import com.agrimarket.dto.CategoryRequest;
import com.agrimarket.entity.Category;
import com.agrimarket.entity.User;
import com.agrimarket.service.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    public AdminDashboardResponse getDashboard() {
        return adminService.getDashboard();
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return adminService.getAllUsers();
    }

    @GetMapping("/farmers")
    public List<User> getFarmers() {
        return adminService.getFarmers();
    }

    @PutMapping("/farmers/{id}/approve")
    public String approveFarmer(@PathVariable Long id) {
        return adminService.approveFarmer(id);
    }

    @PostMapping("/categories")
    public String addCategory(@RequestBody CategoryRequest request) {
        return adminService.addCategory(request);
    }

    @GetMapping("/categories")
    public List<Category> getCategories() {
        return adminService.getAllCategories();
    }

    @DeleteMapping("/categories/{id}")
    public String deleteCategory(@PathVariable Long id) {
        return adminService.deleteCategory(id);
    }
}