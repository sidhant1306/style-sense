package com.example.stylesensebackend.services;

import com.example.stylesensebackend.records.SerperImageContent;
import com.example.stylesensebackend.records.SerperResponseList;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.HttpEntity;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpHeaders;

import java.util.HashMap;
import java.util.List;
import java.util.Map;


@Service
public class SerperService {
    private final RestTemplateBuilder restTemplateBuilder;
    @Value("${serper.api.key}")
    String apiKey;

    public SerperService(RestTemplateBuilder restTemplateBuilder) {
        this.restTemplateBuilder = restTemplateBuilder;
    }

    public String fetchImage(String searchQuery) {
        if (searchQuery == null || searchQuery.isBlank()) {
            return null;
        }

        // First attempt with the original query
        String result = doSearch(searchQuery);
        if (result != null) {
            return result;
        }

        // Retry with a simplified fallback query
        String fallback = searchQuery.replaceAll("(?i)(for men|men's|male|boys|boy's)", "").trim() + " men's style";
        System.out.println("Retrying with fallback query: " + fallback);
        return doSearch(fallback);
    }

    private String doSearch(String searchQuery) {
        String url = "https://google.serper.dev/images";

        HttpHeaders headers = new HttpHeaders();
        headers.add("X-API-KEY", apiKey.trim());
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> body = new HashMap<>();
        body.put("q", searchQuery);
        body.put("num", 5);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<SerperResponseList> response = restTemplateBuilder.build().postForEntity(url, request, SerperResponseList.class);

            if (response.getBody() != null && response.getBody().images() != null) {
                List<SerperImageContent> images = response.getBody().images();
                // Pick the first image that has a valid URL
                for (SerperImageContent img : images) {
                    if (img.imageUrl() != null && !img.imageUrl().isBlank()) {
                        System.out.println("Image found: " + img.imageUrl());
                        return img.imageUrl();
                    }
                }
            }
            System.out.println("No image found for query: " + searchQuery);
        } catch (Exception e) {
            System.err.println("Serper API Error: " + e.getMessage());
        }
        return null;
    }
}
