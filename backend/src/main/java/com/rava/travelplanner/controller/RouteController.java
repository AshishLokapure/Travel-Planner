package com.rava.travelplanner.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class RouteController {

    @GetMapping("/test")
    public Map<String, String> test() {
        return Map.of(
            "status", "UP",
            "message", "RAVA Smart Travel Planner Backend is running!",
            "version", "1.0.0"
        );
    }
}
