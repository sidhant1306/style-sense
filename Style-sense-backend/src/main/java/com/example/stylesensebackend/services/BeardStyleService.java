package com.example.stylesensebackend.services;

import com.example.stylesensebackend.dao.BeardStyleRepository;
import com.example.stylesensebackend.dao.UserRepository;
import com.example.stylesensebackend.models.BeardStyle;
import com.example.stylesensebackend.models.User;
import com.example.stylesensebackend.models.UserFeatures;
import jakarta.transaction.Transactional;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BeardStyleService {
    private final BeardStyleRepository beardStyleRepo;

    public BeardStyleService(BeardStyleRepository beardStyleRepo, UserRepository userRepository) {
        this.beardStyleRepo = beardStyleRepo;
    }
    public ResponseEntity<List<BeardStyle>> getAllBeardStyles() {
     return ResponseEntity.ok(beardStyleRepo.findAll());
    }

}
