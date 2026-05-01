package com.calculator.controller;

import com.calculator.service.CalculatorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class CalculatorController {

    private final CalculatorService calculatorService;

    public CalculatorController(CalculatorService calculatorService) {
        this.calculatorService = calculatorService;
    }

    @GetMapping("/calculate")
    public ResponseEntity<?> calculate(
            @RequestParam double a,
            @RequestParam double b,
            @RequestParam String operation) {

        double result;

        switch (operation.toLowerCase()) {
            case "add":
                result = calculatorService.add(a, b);
                break;
            case "subtract":
                result = calculatorService.subtract(a, b);
                break;
            case "multiply":
                result = calculatorService.multiply(a, b);
                break;
            case "divide":
                result = calculatorService.divide(a, b);
                break;
            default:
                return ResponseEntity.badRequest().body(
                        Map.of("error", "Invalid operation: " + operation +
                                ". Supported operations: add, subtract, multiply, divide"));
        }

        return ResponseEntity.ok(Map.of("result", result));
    }
}
