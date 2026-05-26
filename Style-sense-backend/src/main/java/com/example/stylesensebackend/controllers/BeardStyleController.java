package com.example.stylesensebackend.controllers;

import com.example.stylesensebackend.models.BeardStyle;
import com.example.stylesensebackend.services.BeardStyleService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/beardstyles")
public class BeardStyleController {

    public BeardStyleService beardStyleService;

    public BeardStyleController(BeardStyleService service) {
        this.beardStyleService = service;
    }
    @GetMapping("/get-all-beardstyles")
    public ResponseEntity<List<BeardStyle>> getAllBeardStyles() {
        return beardStyleService.getAllBeardStyles();
    }



}
