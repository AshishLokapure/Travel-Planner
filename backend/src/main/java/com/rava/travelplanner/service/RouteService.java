package com.rava.travelplanner.service;

import com.rava.travelplanner.data.MockData;
import com.rava.travelplanner.dsa.Graph;
import com.rava.travelplanner.model.DsaInfo;
import com.rava.travelplanner.model.RouteRequest;
import com.rava.travelplanner.model.RouteResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RouteService {

    private final Graph cityGraph = MockData.buildCityGraph();

    public RouteResponse planRoute(RouteRequest request) {
        String source = request.getSource();
        String destination = request.getDestination();
        String type = request.getType();

        List<String> path;
        DsaInfo dsaInfo;

        switch (type.toLowerCase()) {
            case "cheapest":
                path = cityGraph.dijkstraCheapestCost(source, destination);
                dsaInfo = new DsaInfo(
                    "Graph + Min-Priority Queue",
                    "Dijkstra's Algorithm (Cost Weight)",
                    "The city network is modeled as a weighted graph where each edge has a cost in INR. " +
                    "Dijkstra's algorithm uses a min-priority queue to always expand the cheapest unvisited city first, " +
                    "guaranteeing the minimum cost path from source to destination.",
                    "O((V + E) log V) where V = cities, E = routes"
                );
                break;

            case "leaststops":
                path = cityGraph.bfsLeastStops(source, destination);
                dsaInfo = new DsaInfo(
                    "Graph + Queue (BFS)",
                    "Breadth-First Search (BFS)",
                    "The city network is traversed level by level using BFS. Since all edges are treated equally " +
                    "(unweighted), BFS guarantees finding the path with the fewest intermediate stops between source " +
                    "and destination.",
                    "O(V + E) where V = cities, E = routes"
                );
                break;

            default: // shortest distance
                path = cityGraph.dijkstraShortestDistance(source, destination);
                dsaInfo = new DsaInfo(
                    "Graph + Min-Priority Queue",
                    "Dijkstra's Algorithm (Distance Weight)",
                    "The city network is modeled as a weighted directed graph. Each edge has a distance in km. " +
                    "Dijkstra's algorithm explores cities in order of increasing distance from the source, " +
                    "guaranteeing the shortest distance path.",
                    "O((V + E) log V) where V = cities, E = routes"
                );
                break;
        }

        if (path.isEmpty()) {
            return new RouteResponse(
                List.of("No route found between " + source + " and " + destination),
                0, 0, 0, dsaInfo
            );
        }

        double[] metrics = cityGraph.calculatePathMetrics(path);
        return new RouteResponse(path, metrics[0], metrics[1], metrics[2], dsaInfo);
    }
}
