package com.example.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.student;
import com.example.demo.service.StudentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173") // อนุญาตให้ React app ที่รันบน localhost:5173 เข้าถึง API
public class StudentController {
    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public List<student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/total-score")
    public double getTotalScore() {
        return studentService.getTotalScore();
    }

    @PostMapping
    public student createStudent(@RequestBody student newStudent) {
        return studentService.addStudent(newStudent);
    }

    @GetMapping("/{name}")
    public ResponseEntity<student> getStudentByName(@PathVariable String name) {
        student found = studentService.getStudentByName(name);
        if (found == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(found);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudentById(@PathVariable Long id) {
        boolean isDeleted = studentService.deleteStudentById(id);
        if (!isDeleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok("deleted student with ID " + id + " successfully");
    }

    @PutMapping("/{id}/score")
    public ResponseEntity<student> updateScore(@PathVariable Long id,
            @RequestBody java.util.Map<String, Double> body) {
        Double newScore = body.get("score");
        if (newScore == null) {
            return ResponseEntity.badRequest().build();
        }
        student updated = studentService.updateStudentScore(id, newScore);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }
    @PutMapping("/{id}")
    public ResponseEntity<student> updateStudent(@PathVariable Long id, @Valid @RequestBody student updatedData) {
        student updated = studentService.updateStudentScore(id, updatedData.getScore());
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }
}
 