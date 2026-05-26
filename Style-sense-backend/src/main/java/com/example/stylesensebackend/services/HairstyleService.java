package com.example.stylesensebackend.services;

import com.example.stylesensebackend.dao.HairstyleRepository;
import com.example.stylesensebackend.dao.UserRepository;
import com.example.stylesensebackend.models.Hairstyle;
import com.example.stylesensebackend.models.User;
import com.example.stylesensebackend.models.UserFeatures;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HairstyleService {

    private final HairstyleRepository hairstyleRepo;

    public HairstyleService(HairstyleRepository hairstyleRepo, UserRepository userRepository) {
        this.hairstyleRepo = hairstyleRepo;
    }
    public ResponseEntity<List<Hairstyle>> getAllHairstyles() {
     return ResponseEntity.ok(hairstyleRepo.findAll());
    }
}
