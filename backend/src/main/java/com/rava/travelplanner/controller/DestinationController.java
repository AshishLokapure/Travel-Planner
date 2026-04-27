package com.rava.travelplanner.controller;

import com.rava.travelplanner.model.RouteRequest;
import com.rava.travelplanner.model.RouteResponse;
import com.rava.travelplanner.service.RouteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/routes")
public class DestinationController {

    @Autowired
    private RouteService routeService;

    @PostMapping("/plan")
    public RouteResponse planRoute(@RequestBody RouteRequest request) {
        return routeService.planRoute(request);
    }
}
