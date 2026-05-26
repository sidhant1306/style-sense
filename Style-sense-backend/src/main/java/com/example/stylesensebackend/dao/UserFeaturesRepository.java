package com.example.stylesensebackend.dao;

import com.example.stylesensebackend.models.UserFeatures;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserFeaturesRepository extends JpaRepository<UserFeatures, Integer> {
}