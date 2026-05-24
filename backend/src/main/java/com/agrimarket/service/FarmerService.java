package com.agrimarket.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.agrimarket.dto.FarmerProfileRequest;
import com.agrimarket.entity.FarmerProfile;
import com.agrimarket.entity.User;
import com.agrimarket.repository.FarmerProfileRepository;
import com.agrimarket.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FarmerService {

    private final FarmerProfileRepository farmerProfileRepository;
    private final UserRepository userRepository;

    public String createProfile(FarmerProfileRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        // Update existing profile if it exists, otherwise create new
        FarmerProfile profile = farmerProfileRepository.findByUserEmail(email)
                .orElse(new FarmerProfile());

        profile.setFarmLocation(request.getFarmLocation());
        profile.setCropTypes(request.getCropTypes());
        profile.setFarmingMethod(request.getFarmingMethod());
        profile.setUser(user);

        farmerProfileRepository.save(profile);

        return "Farmer Profile Saved Successfully";
    }

    // Used by PublicController — returns farmer user + their profile as a map
    public Map<String, Object> getFarmerWithProfile(Long farmerId) {

        User farmer = userRepository.findById(farmerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Farmer not found"));

        FarmerProfile profile = farmerProfileRepository.findByUserEmail(farmer.getEmail()).orElse(null);

        Map<String, Object> result = new HashMap<>();
        result.put("id", farmer.getId());
        result.put("name", farmer.getName());
        result.put("email", farmer.getEmail());
        result.put("farmerProfile", profile);

        return result;
    }
}