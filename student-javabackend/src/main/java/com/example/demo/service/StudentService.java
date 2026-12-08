package com.example.demo.service;

import java.util.List;

import com.example.demo.model.ScholarshipStudent;
import com.example.demo.model.student;
import com.example.demo.repository.StudentRepository;

import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
        if (studentRepository.count() == 0) {
            studentRepository.save(new student("Alice", 20, 85.0));
            studentRepository.save(new student("Bob", 22, 75.0));
            studentRepository.save(new ScholarshipStudent("Charlie", 21, 90.0, 5.0));
        }
    }

 
    public List<student> getAllStudents() {
        return studentRepository.findAll();
    }

    public student addStudent(student newStudent) {
        return studentRepository.save(newStudent);
    }

    public double getTotalScore() {
        double total = 0;
        for (student s : studentRepository.findAll()) {
            total += s.getFinalScore();
        }
        return total;
    }
    public student getStudentByName(String name) {
        return studentRepository.findByNameIgnoreCase(name).orElse(null);
    }
    
    public boolean deleteStudentByName(String name) {
        Optional<student> found = studentRepository.findByNameIgnoreCase(name);
        if (found.isPresent()) {
            studentRepository.delete(found.get());
            return true;
        }
        return false;
    }
public student updateStudentScore(Long id, double newScore) {
        return studentRepository.findById(id).map(s -> {
            s.setScore(newScore);
            return studentRepository.save(s);
        }).orElse(null);
    }
 
    
    public student updateStudentById(Long id, student updatedData) {
        return studentRepository.findById(id).map(existing -> {
            existing.setName(updatedData.getName());
            existing.setAge(updatedData.getAge());
            existing.setScore(updatedData.getScore());
            if (existing instanceof ScholarshipStudent existingSch && updatedData instanceof ScholarshipStudent updatedSch) {
                existingSch.setBonusScore(updatedSch.getBonusScore());
            }
            return studentRepository.save(existing);
        }).orElse(null);
    }

    public boolean deleteStudentById(Long id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }
}