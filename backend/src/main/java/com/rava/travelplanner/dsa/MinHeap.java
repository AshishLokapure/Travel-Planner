package com.rava.travelplanner.dsa;

import com.rava.travelplanner.model.Hotel;
import java.util.ArrayList;
import java.util.List;

/**
 * MinHeap implementation for Hotels.
 * Used to find cheapest hotels (by price) or nearest hotels (by distance).
 * 
 * Time Complexity:
 * - Insert: O(log n)
 * - Extract Min: O(log n)
 * - Build Heap: O(n)
 */
public class MinHeap {

    private final List<Hotel> heap = new ArrayList<>();
    private final String sortBy; // "price" or "distance"

    public MinHeap(String sortBy) {
        this.sortBy = sortBy;
    }

    private double getValue(Hotel h) {
        return sortBy.equals("price") ? h.getPrice() : h.getDistanceFromCenter();
    }

    private int parent(int i) { return (i - 1) / 2; }
    private int left(int i) { return 2 * i + 1; }
    private int right(int i) { return 2 * i + 2; }

    public void insert(Hotel hotel) {
        heap.add(hotel);
        heapifyUp(heap.size() - 1);
    }

    private void heapifyUp(int i) {
        while (i > 0 && getValue(heap.get(parent(i))) > getValue(heap.get(i))) {
            swap(i, parent(i));
            i = parent(i);
        }
    }

    public Hotel extractMin() {
        if (heap.isEmpty()) return null;
        Hotel min = heap.get(0);
        Hotel last = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, last);
            heapifyDown(0);
        }
        return min;
    }

    private void heapifyDown(int i) {
        int smallest = i;
        int l = left(i), r = right(i);
        if (l < heap.size() && getValue(heap.get(l)) < getValue(heap.get(smallest))) smallest = l;
        if (r < heap.size() && getValue(heap.get(r)) < getValue(heap.get(smallest))) smallest = r;
        if (smallest != i) {
            swap(i, smallest);
            heapifyDown(smallest);
        }
    }

    private void swap(int i, int j) {
        Hotel temp = heap.get(i);
        heap.set(i, heap.get(j));
        heap.set(j, temp);
    }

    public List<Hotel> extractAll() {
        List<Hotel> result = new ArrayList<>();
        while (!heap.isEmpty()) {
            result.add(extractMin());
        }
        return result;
    }

    public int size() { return heap.size(); }
}
