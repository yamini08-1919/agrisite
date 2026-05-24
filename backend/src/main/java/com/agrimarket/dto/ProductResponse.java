package com.agrimarket.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProductResponse {

    private Long id;

    private String name;

    private String category;

    private Double price;

    private Integer quantity;

    private Boolean organic;

    private String harvestDate;

    private String farmerName;
}