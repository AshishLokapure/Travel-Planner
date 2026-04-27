package com.rava.travelplanner.model;

public class CityRoute {
    private String source;
    private String destination;
    private double distance;  // km
    private double cost;      // INR
    private double time;      // hours

    public CityRoute() {}

    public CityRoute(String source, String destination, double distance, double cost, double time) {
        this.source = source;
        this.destination = destination;
        this.distance = distance;
        this.cost = cost;
        this.time = time;
    }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public double getDistance() { return distance; }
    public void setDistance(double distance) { this.distance = distance; }

    public double getCost() { return cost; }
    public void setCost(double cost) { this.cost = cost; }

    public double getTime() { return time; }
    public void setTime(double time) { this.time = time; }
}
