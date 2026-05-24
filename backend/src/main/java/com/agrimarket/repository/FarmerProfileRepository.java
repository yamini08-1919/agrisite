package com.agrimarket.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrimarket.entity.FarmerProfile;

public interface FarmerProfileRepository extends JpaRepository<FarmerProfile, Long> {

    Optional<FarmerProfile> findByUserEmail(String email);
}