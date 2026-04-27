package com.rava.travelplanner.controller;

import com.rava.travelplanner.model.Booking;
import com.rava.travelplanner.service.BookingService;
import com.rava.travelplanner.service.SearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private SearchService searchService;

    @GetMapping("/search")
    public Map<String, Object> search(@RequestParam String q) {
        return searchService.search(q);
    }

    @PostMapping("/bookings")
    public Map<String, Object> createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    @GetMapping("/bookings/status")
    public Map<String, Object> getQueueStatus() {
        return bookingService.getQueueStatus();
    }
}
