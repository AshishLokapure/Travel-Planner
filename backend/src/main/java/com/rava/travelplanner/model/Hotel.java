package com.rava.travelplanner.model;

import java.util.List;

public class Hotel {
    private String id;
    private String city;
    private String name;
    private double price;        // per night INR
    private double rating;       // out of 5
    private double distanceFromCenter; // km
    private List<String> amenities;
    private String imageUrl;

    public Hotel() {}

    public Hotel(String id, String city, String name, double price, double rating,
                 double distanceFromCenter, List<String> amenities, String imageUrl) {
        this.id = id;
        this.city = city;
        this.name = name;
        this.price = price;
        this.rating = rating;
        this.distanceFromCenter = distanceFromCenter;
        this.amenities = amenities;
        this.imageUrl = imageUrl;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }

    public double getDistanceFromCenter() { return distanceFromCenter; }
    public void setDistanceFromCenter(double distanceFromCenter) { this.distanceFromCenter = distanceFromCenter; }

    public List<String> getAmenities() { return amenities; }
    public void setAmenities(List<String> amenities) { this.amenities = amenities; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
