package com.agrimarket.dto;

import lombok.Data;

@Data
public class FarmerProfileRequest {

    private String farmLocation;

    private String cropTypes;

    private String farmingMethod;
}