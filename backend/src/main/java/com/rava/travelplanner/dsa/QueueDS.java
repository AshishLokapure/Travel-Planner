package com.rava.travelplanner.dsa;

import com.rava.travelplanner.model.Booking;
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

/**
 * Queue Data Structure for Booking Management.
 * 
 * Implements FIFO (First In, First Out) order for bookings.
 * New booking requests are enqueued and processed in order.
 * 
 * Time Complexity:
 * - Enqueue: O(1)
 * - Dequeue: O(1)
 * - Peek: O(1)
 */
public class QueueDS {

    private final Queue<Booking> bookingQueue = new LinkedList<>();

    /**
     * Add a new booking to the queue
     */
    public void enqueue(Booking booking) {
        bookingQueue.offer(booking);
        // Update queue position for all items
        updateQueuePositions();
    }

    /**
     * Process (remove) the next booking from the queue
     */
    public Booking dequeue() {
        Booking b = bookingQueue.poll();
        updateQueuePositions();
        return b;
    }

    /**
     * Peek at the front booking without removing
     */
    public Booking peek() {
        return bookingQueue.peek();
    }

    /**
     * Get current size of the queue
     */
    public int size() {
        return bookingQueue.size();
    }

    /**
     * Check if queue is empty
     */
    public boolean isEmpty() {
        return bookingQueue.isEmpty();
    }

    /**
     * Get all bookings as a list (for status display)
     */
    public List<Booking> getAllBookings() {
        return new ArrayList<>(bookingQueue);
    }

    /**
     * Update queue positions for all bookings
     */
    private void updateQueuePositions() {
        int pos = 1;
        for (Booking b : bookingQueue) {
            b.setQueuePosition(pos++);
        }
    }
}
