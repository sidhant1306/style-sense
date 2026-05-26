package com.example.stylesensebackend.controllers;

import com.example.stylesensebackend.models.Hairstyle;
import com.example.stylesensebackend.services.HairstyleService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/hairstyles")
public class HairstyleController {

    public HairstyleService hairstyleService;

    public HairstyleController(HairstyleService service) {
        this.hairstyleService = service;
    }
    @GetMapping("/get-all-hairstyles")
    public ResponseEntity<List<Hairstyle>> getAllHairstyles() {
        return hairstyleService.getAllHairstyles();
    }

}
