package com.agrimarket.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "farmer_profiles")
@Data
public class FarmerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String farmLocation;

    private String cropTypes;

    private String farmingMethod;

    private Boolean verified = false;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}