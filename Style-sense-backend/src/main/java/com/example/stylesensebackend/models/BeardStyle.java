package com.example.stylesensebackend.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class BeardStyle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer beardStyleId;

    @Column(nullable = false)
    private String beardStyleName;

    private String beardStyleDescription;

    private String suitedFaceShape;

    private String suitedHairType;

    private String suitedSkinTone;

    private String imageUrl;

    private String suitedHairLength;
}
