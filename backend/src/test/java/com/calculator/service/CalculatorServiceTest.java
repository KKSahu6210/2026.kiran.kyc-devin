package com.calculator.service;

import com.calculator.exception.DivisionByZeroException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class CalculatorServiceTest {

    private CalculatorService calculatorService;

    @BeforeEach
    void setUp() {
        calculatorService = new CalculatorService();
    }

    // Addition tests
    @Test
    void addPositiveNumbers() {
        assertEquals(5.0, calculatorService.add(2, 3));
    }

    @Test
    void addNegativeNumbers() {
        assertEquals(-5.0, calculatorService.add(-2, -3));
    }

    @Test
    void addDecimals() {
        assertEquals(3.3, calculatorService.add(1.1, 2.2), 0.0001);
    }

    @Test
    void addWithZero() {
        assertEquals(5.0, calculatorService.add(5, 0));
    }

    // Subtraction tests
    @Test
    void subtractPositiveNumbers() {
        assertEquals(2.0, calculatorService.subtract(5, 3));
    }

    @Test
    void subtractNegativeNumbers() {
        assertEquals(1.0, calculatorService.subtract(-2, -3));
    }

    @Test
    void subtractDecimals() {
        assertEquals(1.1, calculatorService.subtract(3.3, 2.2), 0.0001);
    }

    @Test
    void subtractWithZero() {
        assertEquals(5.0, calculatorService.subtract(5, 0));
    }

    // Multiplication tests
    @Test
    void multiplyPositiveNumbers() {
        assertEquals(15.0, calculatorService.multiply(3, 5));
    }

    @Test
    void multiplyNegativeNumbers() {
        assertEquals(6.0, calculatorService.multiply(-2, -3));
    }

    @Test
    void multiplyDecimals() {
        assertEquals(2.42, calculatorService.multiply(1.1, 2.2), 0.0001);
    }

    @Test
    void multiplyWithZero() {
        assertEquals(0.0, calculatorService.multiply(5, 0));
    }

    // Division tests
    @Test
    void dividePositiveNumbers() {
        assertEquals(2.5, calculatorService.divide(5, 2));
    }

    @Test
    void divideNegativeNumbers() {
        assertEquals(2.0, calculatorService.divide(-6, -3));
    }

    @Test
    void divideDecimals() {
        assertEquals(1.5, calculatorService.divide(3.3, 2.2), 0.0001);
    }

    @Test
    void divideByZeroThrowsException() {
        assertThrows(DivisionByZeroException.class,
                () -> calculatorService.divide(5, 0));
    }
}
