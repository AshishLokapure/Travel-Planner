package com.rava.travelplanner.service;

import com.rava.travelplanner.dsa.QueueDS;
import com.rava.travelplanner.model.Booking;
import com.rava.travelplanner.model.DsaInfo;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class BookingService {

    // Singleton queue shared across all requests (in-memory, no DB)
    private final QueueDS bookingQueue = new QueueDS();

    public Map<String, Object> createBooking(Booking bookingRequest) {
        // Generate unique ID using UUID (HashMap-like hashing internally)
        String bookingId = "RAVA-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        bookingRequest.setId(bookingId);
        bookingRequest.setStatus("QUEUED");

        bookingQueue.enqueue(bookingRequest);

        DsaInfo dsaInfo = new DsaInfo(
            "Queue (FIFO - LinkedList)",
            "Enqueue Operation",
            "Booking requests are managed using a FIFO Queue backed by a LinkedList. " +
            "Each new booking is enqueued at the rear. This ensures fair processing in the order received. " +
            "The queue position is dynamically assigned and updated as bookings are processed.",
            "Enqueue: O(1), Dequeue: O(1)"
        );

        Map<String, Object> response = new HashMap<>();
        response.put("bookingId", bookingId);
        response.put("queuePosition", bookingRequest.getQueuePosition());
        response.put("totalInQueue", bookingQueue.size());
        response.put("status", "QUEUED");
        response.put("message", "Booking confirmed! You are #" + bookingRequest.getQueuePosition() + " in queue.");
        response.put("booking", bookingRequest);
        response.put("dsaInfo", dsaInfo);
        return response;
    }

    public Map<String, Object> getQueueStatus() {
        List<Booking> allBookings = bookingQueue.getAllBookings();

        DsaInfo dsaInfo = new DsaInfo(
            "Queue (FIFO - LinkedList)",
            "Queue Status View",
            "The booking queue maintains insertion order (FIFO). All pending bookings are visible " +
            "in the order they were submitted. This mirrors real-world ticket booking queues where " +
            "earlier requests are processed first.",
            "Traversal: O(n)"
        );

        Map<String, Object> response = new HashMap<>();
        response.put("queueSize", bookingQueue.size());
        response.put("bookings", allBookings);
        response.put("dsaInfo", dsaInfo);
        return response;
    }
}
