package com.example.stylesensebackend.services;

import com.example.stylesensebackend.dao.UserRepository;
import com.example.stylesensebackend.dtos.AuthResponseDto;
import com.example.stylesensebackend.dtos.LoginRequestDto;
import com.example.stylesensebackend.dtos.RegisterRequestDto;
import com.example.stylesensebackend.dtos.ResponseUser;
import com.example.stylesensebackend.models.User;
import com.example.stylesensebackend.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       JwtService jwtService, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    public ResponseEntity<?> register(RegisterRequestDto request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Email already registered");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .role("USER")
                .build();

        userRepository.save(user);

        String token = jwtService.generateToken(user);

        AuthResponseDto response = AuthResponseDto.builder()
                .token(token)
                .email(user.getEmail())
                .displayName(user.getUsername())
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    public ResponseEntity<?> login(LoginRequestDto request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateToken(user);

        ResponseUser responseUser = ResponseUser.builder()
                .username(user.getUsername())
                .email(user.getEmail())
                .displayName(user.getUsername())
                .build();

        AuthResponseDto response = AuthResponseDto.builder()
                .token(token)
                .email(user.getEmail())
                .displayName(user.getUsername())
                .responseUser(responseUser)
                .build();

        return ResponseEntity.ok(response);
    }


    public ResponseEntity<?> getCurrentUser(User user) {
        User currentUser =  userRepository.findByEmail(user.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        System.out.println(user.getFirstName());
        return ResponseEntity.ok(currentUser);
    }
}
