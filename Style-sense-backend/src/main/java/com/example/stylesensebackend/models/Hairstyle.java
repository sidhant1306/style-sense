package com.example.stylesensebackend.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Hairstyle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer hairstyleId;

    @Column(nullable = false)
    private String hairstyleName;

    private String hairstyleDescription;

    private String suitedFaceShape;

    private String suitedHairType;

    private String suitedSkinTone;

    private String imageUrl;

    private Boolean isBeardStyle;

    private String suitedHairLength;
}
