package com.rava.travelplanner.controller;

import com.rava.travelplanner.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/hotels")
public class SearchController {

    @Autowired
    private HotelService hotelService;

    @GetMapping
    public Map<String, Object> getHotels(
            @RequestParam(defaultValue = "Pune") String city,
            @RequestParam(defaultValue = "cheapest") String sort) {
        return hotelService.getHotels(city, sort);
    }
}
