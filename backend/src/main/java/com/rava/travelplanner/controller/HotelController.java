package com.rava.travelplanner.controller;

import com.rava.travelplanner.service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/destinations")
public class HotelController {

    @Autowired
    private DestinationService destinationService;

    @GetMapping("/tree")
    public Map<String, Object> getDestinationTree() {
        return destinationService.getDestinationTree();
    }
}
