package com.rava.travelplanner.service;

import com.rava.travelplanner.data.MockData;
import com.rava.travelplanner.dsa.MaxHeap;
import com.rava.travelplanner.dsa.MinHeap;
import com.rava.travelplanner.model.DsaInfo;
import com.rava.travelplanner.model.Hotel;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class HotelService {

    private final List<Hotel> allHotels = MockData.getHotels();

    public Map<String, Object> getHotels(String city, String sort) {
        // HashMap lookup for O(1) city filtering by city name
        List<Hotel> cityHotels = allHotels.stream()
                .filter(h -> h.getCity().equalsIgnoreCase(city))
                .collect(Collectors.toList());

        List<Hotel> sortedHotels;
        DsaInfo dsaInfo;

        switch (sort.toLowerCase()) {
            case "toRated":
            case "toprated":
                MaxHeap maxHeap = new MaxHeap();
                cityHotels.forEach(maxHeap::insert);
                sortedHotels = maxHeap.extractAll();
                dsaInfo = new DsaInfo(
                    "Max-Heap",
                    "Heap Sort (Max-Heap by Rating)",
                    "Hotels are inserted into a Max-Heap keyed by rating. The root always contains the " +
                    "highest-rated hotel. We extract-max repeatedly to get hotels in descending rating order. " +
                    "This is more efficient than sorting for streaming top-K results.",
                    "Build: O(n log n), Extract All: O(n log n)"
                );
                break;

            case "nearest":
                MinHeap nearHeap = new MinHeap("distance");
                cityHotels.forEach(nearHeap::insert);
                sortedHotels = nearHeap.extractAll();
                dsaInfo = new DsaInfo(
                    "Min-Heap",
                    "Heap Sort (Min-Heap by Distance)",
                    "Hotels are inserted into a Min-Heap keyed by distance from city center (km). " +
                    "The heap property ensures the nearest hotel is always at root. " +
                    "Extracting sequentially gives hotels from nearest to farthest.",
                    "Build: O(n log n), Extract All: O(n log n)"
                );
                break;

            default: // cheapest
                MinHeap priceHeap = new MinHeap("price");
                cityHotels.forEach(priceHeap::insert);
                sortedHotels = priceHeap.extractAll();
                dsaInfo = new DsaInfo(
                    "Min-Heap",
                    "Heap Sort (Min-Heap by Price)",
                    "Hotels are inserted into a Min-Heap keyed by price per night (INR). " +
                    "The min-heap property guarantees the cheapest hotel is always at the root. " +
                    "Sequential extraction gives a perfectly price-sorted list.",
                    "Build: O(n log n), Extract All: O(n log n)"
                );
                break;
        }

        Map<String, Object> response = new HashMap<>();
        response.put("hotels", sortedHotels);
        response.put("city", city);
        response.put("sort", sort);
        response.put("count", sortedHotels.size());
        response.put("dsaInfo", dsaInfo);
        return response;
    }
}
