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

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;


@Service
public class SerperService {
    private final RestTemplateBuilder restTemplateBuilder;
    @Value("${serper.api.key}")
    String apiKey;

    public SerperService(RestTemplateBuilder restTemplateBuilder) {
        this.restTemplateBuilder = restTemplateBuilder;
    }

    public String fetchImage(String searchQuery) {
        String url = "https://google.serper.dev/images";


        HttpHeaders headers = new HttpHeaders();
        headers.add("X-API-KEY", apiKey.trim());
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> body = new HashMap<>();
        body.put("q", searchQuery);
        body.put("num", 1);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<SerperResponseList> response = restTemplateBuilder.build().postForEntity(url, request, SerperResponseList.class);
            // the above line means: that fetch the list of serper responses and use url and use the request that we created above with body and the headers, and store it in the serperResponseList class

            if(response.getBody() != null && response.getBody().images() != null && !response.getBody().images().isEmpty()) {
                System.out.println("Image found: " + response.getBody().images().get(0).imageUrl());
                return response.getBody().images().get(0).imageUrl();
        }
            System.out.println("No image found");
            }catch (Exception e) {
            System.err.println("Serper API Error: " + e.getMessage());
        }
        // now this function returns the list of url
        return "No image found";
    }
}
