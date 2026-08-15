package com.expensetracker.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name; // e.g. Food, Rent, Salary
    private String type; // "INCOME" or "EXPENSE"
}