package com.example.stylesensebackend.controllers;

import com.example.stylesensebackend.dtos.UserFeatureInputDto;
import com.example.stylesensebackend.records.AiRecommendationResponse;
import com.example.stylesensebackend.services.AiService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/ai")
public class AiController {
    private final AiService aiService;
    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping(value = "/set-features", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> setFeatures( @RequestPart("data") UserFeatureInputDto userFeatureInputDto,
                                          @RequestPart("image") MultipartFile image)  {
        return aiService.setUserFeatures(userFeatureInputDto, image);
    }

    @GetMapping(value = "/get-recommendations")
    public ResponseEntity<List<AiRecommendationResponse>> getRecommendations() {
        return aiService.showRecommendations();
    }
}
