package com.example.stylesensebackend.dao;

import com.example.stylesensebackend.models.Hairstyle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface HairstyleRepository extends JpaRepository<Hairstyle, Integer> {

}
