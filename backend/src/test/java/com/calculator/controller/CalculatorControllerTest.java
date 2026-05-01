package com.calculator.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class CalculatorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void addReturnsCorrectResult() throws Exception {
        mockMvc.perform(get("/api/calculate")
                        .param("a", "5")
                        .param("b", "3")
                        .param("operation", "add"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").value(8.0));
    }

    @Test
    void subtractReturnsCorrectResult() throws Exception {
        mockMvc.perform(get("/api/calculate")
                        .param("a", "10")
                        .param("b", "4")
                        .param("operation", "subtract"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").value(6.0));
    }

    @Test
    void multiplyReturnsCorrectResult() throws Exception {
        mockMvc.perform(get("/api/calculate")
                        .param("a", "6")
                        .param("b", "7")
                        .param("operation", "multiply"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").value(42.0));
    }

    @Test
    void divideReturnsCorrectResult() throws Exception {
        mockMvc.perform(get("/api/calculate")
                        .param("a", "8")
                        .param("b", "2")
                        .param("operation", "divide"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").value(4.0));
    }

    @Test
    void divideByZeroReturnsBadRequest() throws Exception {
        mockMvc.perform(get("/api/calculate")
                        .param("a", "5")
                        .param("b", "0")
                        .param("operation", "divide"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Cannot divide by zero"));
    }

    @Test
    void invalidOperationReturnsBadRequest() throws Exception {
        mockMvc.perform(get("/api/calculate")
                        .param("a", "5")
                        .param("b", "3")
                        .param("operation", "modulus"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").exists());
    }
}
