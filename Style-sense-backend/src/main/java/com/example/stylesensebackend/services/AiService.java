package com.example.stylesensebackend.services;

import com.example.stylesensebackend.dao.UserFeaturesRepository;
import com.example.stylesensebackend.dao.UserRepository;
import com.example.stylesensebackend.records.AiRecommendationResponse;
import com.example.stylesensebackend.records.AiRecommendationsList;
import com.example.stylesensebackend.records.FaceAnalysisResponseDto;
import com.example.stylesensebackend.dtos.UserFeatureInputDto;
import com.example.stylesensebackend.models.User;
import com.example.stylesensebackend.models.UserFeatures;
import jakarta.transaction.Transactional;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.util.MimeType;
import org.springframework.util.MimeTypeUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class AiService {

    private final ChatClient chatClient;
    private final UserFeaturesRepository userFeaturesRepository;
    private final UserRepository userRepository;
    private final SerperService serperService;

    public AiService(ChatClient.Builder chatClientBuilder, UserFeaturesRepository userFeaturesRepository, UserRepository userRepository, SerperService serperService) {
        this.chatClient = chatClientBuilder.build();
        this.userFeaturesRepository = userFeaturesRepository;
        this.userRepository = userRepository;
        this.serperService = serperService;
    }

    // face analysis method :
    public FaceAnalysisResponseDto analyzeFace(MultipartFile file) {
        try {
            // get the file type :
            MimeType mimeType = MimeTypeUtils.parseMimeType(file.getContentType());

            byte[] imageData = file.getBytes();
            System.out.println("analyzing face");
            return this.chatClient.prompt()
                    .user(u -> u
                            .text("Identify face shape, Beard style(clean shave also counts), beard color, beard length and return JSON with variable names : userFaceShape,userBeardStyle, userBeardColor, userBeardLength")
                            .media(mimeType, new ByteArrayResource(imageData)))
                    .call()
                    .entity(FaceAnalysisResponseDto.class);
        }catch (IOException e) {
            throw new RuntimeException("Error reading image file", e);
        }
    }

    // setting user features :
    @Transactional
    public ResponseEntity<String> setUserFeatures(UserFeatureInputDto userFeatureInputDto, MultipartFile file) {
        FaceAnalysisResponseDto faceShape = analyzeFace(file);
        System.out.println(faceShape);

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(username).orElseThrow();
        System.out.println("Username (ai service) : " +user.getUsername());

        UserFeatures userFeatures = new UserFeatures();
        userFeatures.setUserFaceShape(faceShape.userFaceShape());
        System.out.println(userFeatures.getUserFaceShape());
        userFeatures.setUserBeardStyle(faceShape.userBeardStyle());
        userFeatures.setUserBeardColor(faceShape.userBeardColor());
        userFeatures.setUserBeardLength(faceShape.userBeardLength());
        userFeatures.setUserSkinTone(userFeatureInputDto.getSkinTone());
        userFeatures.setUserAge(userFeatureInputDto.getUserAge());
        userFeatures.setUserHeight(userFeatureInputDto.getUserHeight());
        userFeatures.setUserWeight(userFeatureInputDto.getUserWeight());
        userFeatures.setUserHairLength(userFeatureInputDto.getUserHairLength());
        userFeatures.setUserHairType(userFeatureInputDto.getUserHairType());
        user.setUserFeatures(userFeatures);
        userFeaturesRepository.save(userFeatures);

        return ResponseEntity.ok("User features saved successfully");
    }

    @Transactional
    public List<AiRecommendationResponse> findRecommendations() {
        User user = userRepository.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();
        UserFeatures f = user.getUserFeatures();

        String systemText = "You are a professional stylist AI. You must respond ONLY with a valid JSON object. " +
                "Do not include markdown backticks (```json) or any conversational text. " +
                "The JSON must strictly follow this structure: " +
                "{\"aiRecommendations\": [ { \"hairstyleName\": \"...\", \"hairstyleDescription\": \"...\", " +
                "\"hairstyleImagePrompt\": \"...\", \"beardStyleName\": \"...\", ... } ] }";


        String userText = String.format(
                "Recommend 4 unique hairstyle and beard combinations for: Face=%s, Skin=%s, Hair=%s, Length=%s, Height=%s, BeardColor=%s, BeardLength=%s. " +
                        "For each recommendation, provide: " +
                        "1) hairstyleImagePrompt: a short Google image search query for the hairstyle (e.g. 'textured crop hairstyle men') " +
                        "2) beardStyleImagePrompt: a short Google image search query for the beard style (e.g. 'short stubble beard style men'). " +
                        "Keep prompts concise (3-6 words) and highly searchable.",
                f.getUserFaceShape(), f.getUserSkinTone(), f.getUserHairType(), f.getUserHairLength(),
                f.getUserHeight(), f.getUserBeardColor(), f.getUserBeardLength()
        );

        AiRecommendationsList response =  this.chatClient.prompt().system(systemText).user(userText).call().entity(AiRecommendationsList.class);
        System.out.println("response: (findRecommendations)" + response);

       return (response != null) ? response.aiRecommendations() : Collections.emptyList(); // now we have the list of gemini recommended hairstyles (without url but with prompt)
    }

    @Transactional
    public ResponseEntity<List<AiRecommendationResponse>> showRecommendations() {
        List<AiRecommendationResponse> response = findRecommendations();
        if (response.isEmpty()) {
            throw new RuntimeException("No recommendations available");
        }else {

            for (AiRecommendationResponse recommended : response) {

                String hairUrl = serperService.fetchImage(recommended.getHairstyleImagePrompt());
                String beardUrl = serperService.fetchImage(recommended.getBeardStyleImagePrompt());

                // Fallback: if the AI-generated prompt didn't find images, try with just the style name
                if (hairUrl == null && recommended.getHairstyleName() != null) {
                    hairUrl = serperService.fetchImage(recommended.getHairstyleName() + " hairstyle men");
                }
                if (beardUrl == null && recommended.getBeardStyleName() != null) {
                    beardUrl = serperService.fetchImage(recommended.getBeardStyleName() + " beard style men");
                }

                recommended.setHairstyleImageUrl(hairUrl);
                recommended.setBeardStyleImageUrl(beardUrl);
            }
        }
        System.out.println(response);
        return ResponseEntity.ok(response);
        }
    }

