package com.example.stylesensebackend.controllers;

import com.example.stylesensebackend.dtos.LoginRequestDto;
import com.example.stylesensebackend.dtos.RegisterRequestDto;
import com.example.stylesensebackend.models.User;
import com.example.stylesensebackend.services.AuthService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping(value = "/register", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> register(@RequestBody RegisterRequestDto request) {
        return authService.register(request);
    }

    @PostMapping(value = "/login", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> login(@RequestBody LoginRequestDto request) {
        return authService.login(request);
    }

     @GetMapping(value = "/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal User user) {
        return authService.getCurrentUser(user);
     }
}
