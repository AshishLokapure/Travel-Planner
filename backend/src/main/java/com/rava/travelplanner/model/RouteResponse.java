package com.rava.travelplanner.model;

import java.util.List;

public class RouteResponse {
    private List<String> path;
    private double distance;
    private double cost;
    private double time;
    private DsaInfo dsaInfo;

    public RouteResponse() {}

    public RouteResponse(List<String> path, double distance, double cost, double time, DsaInfo dsaInfo) {
        this.path = path;
        this.distance = distance;
        this.cost = cost;
        this.time = time;
        this.dsaInfo = dsaInfo;
    }

    public List<String> getPath() { return path; }
    public void setPath(List<String> path) { this.path = path; }

    public double getDistance() { return distance; }
    public void setDistance(double distance) { this.distance = distance; }

    public double getCost() { return cost; }
    public void setCost(double cost) { this.cost = cost; }

    public double getTime() { return time; }
    public void setTime(double time) { this.time = time; }

    public DsaInfo getDsaInfo() { return dsaInfo; }
    public void setDsaInfo(DsaInfo dsaInfo) { this.dsaInfo = dsaInfo; }
}
