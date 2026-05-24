package com.agrimarket.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class ProductRequest {

    private String name;

    private String category;

    private Double price;

    private Integer quantity;

    private Boolean organic;

    private LocalDate harvestDate;
}