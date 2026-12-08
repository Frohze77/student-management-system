package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

import jakarta.persistence.DiscriminatorColumn;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "student_type")
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.PROPERTY, property = "type", // กำหนดชื่อฟิลด์ใน
                                                                                                 // JSON
                                                                                                 // สำหรับระบุประเภทนักเรียน
        defaultImpl = student.class // ถ้าไม่ส่งฟิลด์ "type" มา ให้ถือว่าเป็นนักเรียนทั่วไป
)
@JsonSubTypes({
        @JsonSubTypes.Type(value = student.class, name = "regular"),
        @JsonSubTypes.Type(value = ScholarshipStudent.class, name = "scholarship")
})
public class student implements Evaluatable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "กรุนาระบุชื่อรนักเรียน  ")
    protected String name;

    @Min(value = 1, message = "อายุของนักเรียนต้องมากกว่า 0")
    @Max(value = 150, message = "อายุของนักเรียนต้องไม่เกิน 150")
    private int age;

    @Min(value = 0, message = "คะแนนของนักเรียนต้องไม่เป็นลบ")
    @Max(value = 100, message = "คะแนนของนักเรียนต้องไม่เกิน 100")
    private double score;

    public student() {
    }

    public student(String name, int age, double score) {
        this.name = name;
        this.age = age;
        setScore(score);
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

  public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public void setScore(double score) {
        if (score < 0 || score > 100) {
            System.out.println("⚠️ แจ้งเตือน (" + name + "): คะแนน " + score + " ไม่ถูกต้อง ระบบปรับเป็น 0 อัตโนมัติ");
            this.score = 0;
        } else {
            this.score = score;
        }
    }

    public String calculateGrade() {
        if (score >= 80)
            return "A";
        if (score >= 70)
            return "B";
        if (score >= 60)
            return "C";
        if (score >= 50)
            return "D";
        return "F";
    }

    @Override
    public String toString() {
        return "[name = " + name + ", age = " + age + ", score = " + score + ", grade = " + calculateGrade() + "]";
    }

    public double getFinalScore() {
        return score;
    }

    @Deprecated
    public boolean isPassed() {
        return getFinalScore() >= 50;
    }

    public void setName(String name) {
        this.name = name;
    }
    public double getScore() {
        return score;
    }
    public String getGrade() {
        return calculateGrade();
    }

}
