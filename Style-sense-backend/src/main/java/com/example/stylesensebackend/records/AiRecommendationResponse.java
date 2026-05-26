package com.example.stylesensebackend.records;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Data
public class AiRecommendationResponse {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    private Integer hairstyleId;

    private String hairstyleName;
    private String hairstyleDescription;
    private String hairstyleImagePrompt;
    private String hairstyleImageUrl;
    private String beardStyleName;
    private String beardStyleDescription;
    private String beardStyleImagePrompt;
    private String beardStyleImageUrl;
}


