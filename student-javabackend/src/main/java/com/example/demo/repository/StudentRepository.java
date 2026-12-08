package com.example.demo.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.student;

public interface StudentRepository extends JpaRepository<student, Long> {

    Optional<student> findByNameIgnoreCase(String name);
}