package com.example.stylesensebackend.dtos;

import lombok.Data;

@Data
public class UserFeatureInputDto {
    private String skinTone;

    private String userHeight;

    private String userWeight;

    private String userHairType;

    private String userHairLength;

    private int userAge;
}
