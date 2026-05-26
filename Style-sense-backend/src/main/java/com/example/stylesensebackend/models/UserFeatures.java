package com.example.stylesensebackend.models;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class UserFeatures {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;


    private String userFaceShape;

    private String userSkinTone;

    private String userHeight;

    private String userWeight;

    private String userHairType;

    private String userBeardStyle;

    private String userBeardColor;

    private String userHairLength;

    private String userBeardLength;

    private int userAge;

    @JsonIgnore
    @OneToOne(mappedBy = "userFeatures")
    private User user;

}
