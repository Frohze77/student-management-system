package com.example.demo.model;

import jakarta.persistence.Entity;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

@Entity 
public class ScholarshipStudent extends student {

    @Min(value = 0, message = "คะแนนโบนัสของนักเรียนต้องไม่เป็นลบ")
    @Max(value = 100, message = "คะแนนโบนัสของนักเรียนต้องไม่เกิน 100")
    private double bonusScore;
    public ScholarshipStudent() {
    }

    public ScholarshipStudent(String name, int age, double score, double bonusScore) {
        super(name, age, score);
        this.bonusScore = bonusScore;
    }

    @Override 
    public double getFinalScore() {
        return Math.min(getScore() + bonusScore, 100.0);
    }

    @Override
    public String calculateGrade() {
        double totalScore = Math.min(getScore() + bonusScore, 100.0);
        if (totalScore >= 80) return "A";
        if (totalScore >= 70) return "B";
        if (totalScore >= 60) return "C";
        if (totalScore >= 50) return "D";
        return "F";
    }

    @Override
    public String toString() {
        return super.toString() + "\n [student bonus: " + name + " has " + bonusScore + " points]";
    }
    public double getBonusScore() {
        return bonusScore;
    }
    public void setBonusScore(double bonusScore) {
        this.bonusScore = bonusScore;
    }

    @Deprecated 
    public boolean isPassed() {
        return getFinalScore() >= 70.0;
    }

}