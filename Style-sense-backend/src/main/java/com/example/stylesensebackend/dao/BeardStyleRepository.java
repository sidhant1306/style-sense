package com.example.stylesensebackend.dao;

import com.example.stylesensebackend.models.BeardStyle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BeardStyleRepository extends JpaRepository<BeardStyle, Integer> {

}
