package com.example.stylesensebackend.dtos;

import lombok.Builder;
import lombok.Data;
@Builder
@Data
public class ResponseUser {
    private String username;
    private String email;
    private String displayName;

}
