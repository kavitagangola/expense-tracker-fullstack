package com.expensetracker.controller;

import com.expensetracker.dto.TransactionDTO;
import com.expensetracker.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @GetMapping
    public List<TransactionDTO> getAll(Authentication auth) {
        return transactionService.getAllForUser(auth.getName());
    }

    @PostMapping
    public TransactionDTO create(@RequestBody TransactionDTO dto, Authentication auth) {
        return transactionService.create(dto, auth.getName());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id, Authentication auth) {
        transactionService.delete(id, auth.getName());
    }
}