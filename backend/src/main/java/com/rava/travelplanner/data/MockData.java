package com.rava.travelplanner.data;

import com.rava.travelplanner.dsa.Graph;
import com.rava.travelplanner.model.Hotel;
import java.util.Arrays;
import java.util.List;

/**
 * Static Mock Data for the RAVA Smart Travel Planner.
 * Uses HashMap internally for fast O(1) lookups.
 */
public class MockData {

    /**
     * Build Indian city graph with distance (km), cost (INR), time (hours)
     */
    public static Graph buildCityGraph() {
        Graph graph = new Graph();

        // Add all cities
        List<String> cities = Arrays.asList(
            "Pune", "Mumbai", "Nashik", "Goa", "Bengaluru",
            "Hyderabad", "Delhi", "Jaipur", "Kochi", "Chennai"
        );
        for (String city : cities) graph.addCity(city);

        // Add routes: (from, to, distance_km, cost_INR, time_hours)
        graph.addEdge("Pune", "Mumbai", 148, 350, 2.5);
        graph.addEdge("Pune", "Nashik", 212, 450, 3.5);
        graph.addEdge("Pune", "Goa", 462, 900, 7.5);
        graph.addEdge("Pune", "Hyderabad", 559, 1100, 9.0);
        graph.addEdge("Pune", "Bengaluru", 840, 1500, 13.0);
        graph.addEdge("Mumbai", "Nashik", 167, 380, 3.0);
        graph.addEdge("Mumbai", "Goa", 590, 1200, 9.5);
        graph.addEdge("Mumbai", "Delhi", 1415, 2500, 22.0);
        graph.addEdge("Nashik", "Delhi", 1400, 2400, 21.0);
        graph.addEdge("Goa", "Bengaluru", 559, 1000, 9.0);
        graph.addEdge("Goa", "Kochi", 600, 1100, 10.0);
        graph.addEdge("Bengaluru", "Kochi", 566, 1050, 9.0);
        graph.addEdge("Bengaluru", "Chennai", 346, 700, 5.5);
        graph.addEdge("Bengaluru", "Hyderabad", 575, 1100, 9.5);
        graph.addEdge("Hyderabad", "Chennai", 626, 1200, 10.5);
        graph.addEdge("Hyderabad", "Delhi", 1568, 2800, 24.0);
        graph.addEdge("Delhi", "Jaipur", 280, 600, 5.0);
        graph.addEdge("Chennai", "Kochi", 682, 1300, 11.0);

        return graph;
    }

    /**
     * Hotel mock data for Indian cities
     */
    public static List<Hotel> getHotels() {
        return Arrays.asList(
            // Pune Hotels
            new Hotel("h1", "Pune", "The Westin Pune", 8500, 4.7, 3.2,
                Arrays.asList("Pool", "Spa", "Gym", "Restaurant", "Free WiFi"),
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"),
            new Hotel("h2", "Pune", "JW Marriott Pune", 9200, 4.8, 2.5,
                Arrays.asList("Pool", "Spa", "Gym", "Bar", "Business Center"),
                "https://images.unsplash.com/photo-1551882547-ff40c4fe799e?w=400"),
            new Hotel("h3", "Pune", "Hyatt Regency Pune", 6800, 4.5, 4.1,
                Arrays.asList("Pool", "Gym", "Restaurant", "Free WiFi"),
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400"),
            new Hotel("h4", "Pune", "Treebo Mint Arya", 1800, 3.8, 1.5,
                Arrays.asList("Free WiFi", "AC", "Parking"),
                "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400"),
            new Hotel("h5", "Pune", "OYO Flagship Downtown", 999, 3.2, 0.8,
                Arrays.asList("Free WiFi", "AC"),
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400"),

            // Mumbai Hotels
            new Hotel("h6", "Mumbai", "Taj Mahal Palace", 22000, 4.9, 1.0,
                Arrays.asList("Pool", "Spa", "Fine Dining", "Heritage Tour", "Gym"),
                "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400"),
            new Hotel("h7", "Mumbai", "The Oberoi Mumbai", 18000, 4.8, 2.0,
                Arrays.asList("Pool", "Spa", "Gym", "Restaurant", "Sea View"),
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400"),
            new Hotel("h8", "Mumbai", "Hotel Marine Plaza", 7500, 4.3, 0.5,
                Arrays.asList("Sea View", "Restaurant", "Free WiFi", "AC"),
                "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400"),
            new Hotel("h9", "Mumbai", "Backpacker Panda", 1200, 3.5, 3.0,
                Arrays.asList("Free WiFi", "Common Kitchen", "Lockers"),
                "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400"),

            // Goa Hotels
            new Hotel("h10", "Goa", "Taj Exotica Goa", 19500, 4.9, 5.0,
                Arrays.asList("Private Beach", "Pool", "Spa", "Water Sports", "Fine Dining"),
                "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400"),
            new Hotel("h11", "Goa", "The Leela Goa", 16000, 4.7, 6.5,
                Arrays.asList("Beach Access", "Pool", "Spa", "Gym", "Casino"),
                "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?w=400"),
            new Hotel("h12", "Goa", "Zostel Goa", 800, 4.1, 2.0,
                Arrays.asList("Beach Nearby", "Common Area", "Free WiFi", "Events"),
                "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400"),
            new Hotel("h13", "Goa", "Holiday Inn Goa", 6500, 4.4, 4.0,
                Arrays.asList("Pool", "Gym", "Restaurant", "Free WiFi", "Bar"),
                "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400"),

            // Bengaluru Hotels
            new Hotel("h14", "Bengaluru", "ITC Gardenia Bangalore", 11000, 4.7, 2.5,
                Arrays.asList("Pool", "Spa", "Gym", "Multiple Restaurants", "Club Floor"),
                "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400"),
            new Hotel("h15", "Bengaluru", "The Leela Palace Bengaluru", 14000, 4.8, 3.0,
                Arrays.asList("Pool", "Spa", "Gym", "Fine Dining", "Lounge"),
                "https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=400"),
            new Hotel("h16", "Bengaluru", "Ibis Bengaluru", 3200, 4.0, 1.5,
                Arrays.asList("Restaurant", "Free WiFi", "Gym"),
                "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=400"),

            // Delhi Hotels
            new Hotel("h17", "Delhi", "The Imperial New Delhi", 20000, 4.9, 3.5,
                Arrays.asList("Pool", "Spa", "Heritage", "Fine Dining", "Gym"),
                "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=400"),
            new Hotel("h18", "Delhi", "Radisson Blu Delhi", 7500, 4.4, 5.0,
                Arrays.asList("Pool", "Gym", "Restaurant", "Bar", "Free WiFi"),
                "https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?w=400"),
            new Hotel("h19", "Delhi", "OYO Townhouse CP", 1500, 3.6, 2.0,
                Arrays.asList("Free WiFi", "AC", "Room Service"),
                "https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=400"),

            // Jaipur Hotels
            new Hotel("h20", "Jaipur", "Rambagh Palace", 35000, 5.0, 4.0,
                Arrays.asList("Royal Heritage", "Pool", "Spa", "Polo Ground", "Fine Dining"),
                "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"),
            new Hotel("h21", "Jaipur", "Samode Haveli", 12000, 4.6, 3.0,
                Arrays.asList("Heritage Pool", "Courtyard", "Restaurant", "Free WiFi"),
                "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=400"),
            new Hotel("h22", "Jaipur", "Hotel Pearl Palace", 2500, 4.3, 1.5,
                Arrays.asList("Rooftop Cafe", "Free WiFi", "AC", "Tours"),
                "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=400"),

            // Kochi Hotels
            new Hotel("h23", "Kochi", "Taj Malabar Resort", 15000, 4.8, 2.0,
                Arrays.asList("Sea View", "Pool", "Spa", "Heritage", "Restaurant"),
                "https://images.unsplash.com/photo-1580977251946-3c3fef83e57e?w=400"),
            new Hotel("h24", "Kochi", "Fort House Hotel", 4500, 4.2, 0.3,
                Arrays.asList("Waterfront", "Restaurant", "Free WiFi", "Garden"),
                "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400"),

            // Chennai Hotels
            new Hotel("h25", "Chennai", "ITC Grand Chola", 13000, 4.8, 3.5,
                Arrays.asList("Pool", "Spa", "Gym", "Multiple Restaurants", "Club"),
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"),
            new Hotel("h26", "Chennai", "The Residency Towers", 5500, 4.3, 2.0,
                Arrays.asList("Pool", "Restaurant", "Free WiFi", "Business Center"),
                "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400"),

            // Hyderabad Hotels
            new Hotel("h27", "Hyderabad", "Taj Falaknuma Palace", 40000, 5.0, 6.0,
                Arrays.asList("Heritage Palace", "Pool", "Spa", "Italian Gardens", "Fine Dining"),
                "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400"),
            new Hotel("h28", "Hyderabad", "Novotel Hyderabad", 6800, 4.4, 3.0,
                Arrays.asList("Pool", "Gym", "Restaurant", "Free WiFi", "Bar"),
                "https://images.unsplash.com/photo-1519690889869-e705e59f72e1?w=400"),

            // Nashik Hotels
            new Hotel("h29", "Nashik", "The Gateway Hotel Nashik", 4200, 4.1, 2.5,
                Arrays.asList("Pool", "Restaurant", "Free WiFi", "Gym"),
                "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400"),
            new Hotel("h30", "Nashik", "Ginger Nashik", 2000, 3.7, 1.0,
                Arrays.asList("Free WiFi", "AC", "Restaurant"),
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400")
        );
    }

    /**
     * Cities for Trie-based search
     */
    public static List<String> getSearchableTerms() {
        return Arrays.asList(
            "Pune", "Mumbai", "Nashik", "Goa", "Bengaluru",
            "Hyderabad", "Delhi", "Jaipur", "Kochi", "Chennai",
            "Panaji", "Maharashtra", "Karnataka", "Kerala", "Rajasthan",
            "Shaniwar Wada", "Gateway of India", "Marine Drive",
            "Calangute Beach", "Dudhsagar Falls", "Amber Fort",
            "Hawa Mahal", "Red Fort", "Qutub Minar", "India Gate",
            "Lalbagh", "Fort Kochi", "Trimbakeshwar"
        );
    }
}
