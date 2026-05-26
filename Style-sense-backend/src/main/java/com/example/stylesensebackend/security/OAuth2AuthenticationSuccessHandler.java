package com.example.stylesensebackend.security;

import com.example.stylesensebackend.dao.UserRepository;
import com.example.stylesensebackend.models.User;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.util.Map;
import java.util.UUID;

@Component
public class OAuth2AuthenticationSuccessHandler implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final String authorizedRedirectUri;

    public OAuth2AuthenticationSuccessHandler(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            @Value("${app.oauth2.authorized-redirect-uri:http://localhost:5173/oauth2/redirect}") String authorizedRedirectUri
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authorizedRedirectUri = authorizedRedirectUri;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException, ServletException {
        OAuth2User oauth2User = (OAuth2User) authentication.getPrincipal();
        Map<String, Object> attributes = oauth2User.getAttributes();
        String email = getRequiredString(attributes, "email");

        User user = userRepository.findByEmail(email)
                .map(existingUser -> updateOAuthProfile(existingUser, attributes))
                .orElseGet(() -> createOAuthUser(email, attributes));

        String token = jwtService.generateToken(user);
        String redirectUrl = UriComponentsBuilder.fromUriString(authorizedRedirectUri)
                .queryParam("token", token)
                .queryParam("email", user.getEmail())
                .queryParam("displayName", displayName(user, attributes))
                .build()
                .encode()
                .toUriString();

        response.sendRedirect(redirectUrl);
    }

    private User createOAuthUser(String email, Map<String, Object> attributes) {
        String displayName = firstPresent(attributes, "name", "given_name", "login");
        User user = User.builder()
                .username(uniqueUsername(displayName, email))
                .email(email)
                .password(passwordEncoder.encode(UUID.randomUUID().toString()))
                .firstName(stringValue(attributes.get("given_name")))
                .lastName(stringValue(attributes.get("family_name")))
                .userImage(stringValue(attributes.get("picture")))
                .role("USER")
                .build();

        return userRepository.save(user);
    }

    private User updateOAuthProfile(User user, Map<String, Object> attributes) {
        boolean changed = false;
        String firstName = stringValue(attributes.get("given_name"));
        String lastName = stringValue(attributes.get("family_name"));
        String picture = stringValue(attributes.get("picture"));

        if (user.getFirstName() == null && firstName != null) {
            user.setFirstName(firstName);
            changed = true;
        }
        if (user.getLastName() == null && lastName != null) {
            user.setLastName(lastName);
            changed = true;
        }
        if (picture != null && !picture.equals(user.getUserImage())) {
            user.setUserImage(picture);
            changed = true;
        }

        return changed ? userRepository.save(user) : user;
    }

    private String getRequiredString(Map<String, Object> attributes, String key) {
        String value = stringValue(attributes.get(key));
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("OAuth2 provider did not return an email address");
        }
        return value;
    }

    private String uniqueUsername(String displayName, String email) {
        String baseUsername = displayName != null && !displayName.isBlank()
                ? displayName
                : email.substring(0, email.indexOf('@'));
        String normalized = baseUsername.trim()
                .toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");

        if (normalized.isBlank()) {
            normalized = "user";
        }

        String candidate = normalized;
        int suffix = 1;
        while (userRepository.findByUsername(candidate) != null) {
            candidate = normalized + "-" + suffix;
            suffix++;
        }
        return candidate;
    }

    private String displayName(User user, Map<String, Object> attributes) {
        String providerName = firstPresent(attributes, "name", "login");
        if (providerName != null) {
            return providerName;
        }
        if (user.getFirstName() != null || user.getLastName() != null) {
            return ((user.getFirstName() != null ? user.getFirstName() : "") + " "
                    + (user.getLastName() != null ? user.getLastName() : "")).trim();
        }
        return user.getEmail();
    }

    private String firstPresent(Map<String, Object> attributes, String... keys) {
        for (String key : keys) {
            String value = stringValue(attributes.get(key));
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }

    private String stringValue(Object value) {
        return value instanceof String string ? string : null;
    }
}
