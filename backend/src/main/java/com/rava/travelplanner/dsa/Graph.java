package com.rava.travelplanner.dsa;

import java.util.*;

/**
 * Graph using Adjacency List representation.
 * Used for route planning between cities.
 * 
 * Supports:
 * - Dijkstra's algorithm for shortest/cheapest path
 * - BFS for minimum stops path
 */
public class Graph {

    // Node represents a neighboring city with edge weight
    public static class Edge {
        String neighbor;
        double distance;
        double cost;
        double time;

        public Edge(String neighbor, double distance, double cost, double time) {
            this.neighbor = neighbor;
            this.distance = distance;
            this.cost = cost;
            this.time = time;
        }
    }

    // Adjacency list: city -> list of edges
    private final Map<String, List<Edge>> adjacencyList = new HashMap<>();

    public void addCity(String city) {
        adjacencyList.putIfAbsent(city, new ArrayList<>());
    }

    public void addEdge(String from, String to, double distance, double cost, double time) {
        adjacencyList.computeIfAbsent(from, k -> new ArrayList<>())
                .add(new Edge(to, distance, cost, time));
        adjacencyList.computeIfAbsent(to, k -> new ArrayList<>())
                .add(new Edge(from, distance, cost, time));
    }

    public Set<String> getCities() {
        return adjacencyList.keySet();
    }

    public List<Edge> getNeighbors(String city) {
        return adjacencyList.getOrDefault(city, new ArrayList<>());
    }

    /**
     * Dijkstra's Algorithm - Shortest Distance Path
     * Time Complexity: O((V + E) log V)
     */
    public List<String> dijkstraShortestDistance(String source, String destination) {
        return dijkstra(source, destination, "distance");
    }

    /**
     * Dijkstra's Algorithm - Cheapest Cost Path
     * Time Complexity: O((V + E) log V)
     */
    public List<String> dijkstraCheapestCost(String source, String destination) {
        return dijkstra(source, destination, "cost");
    }

    private List<String> dijkstra(String source, String destination, String weightType) {
        // dist map stores minimum cost to reach each city
        Map<String, Double> dist = new HashMap<>();
        // prev map for path reconstruction
        Map<String, String> prev = new HashMap<>();

        for (String city : adjacencyList.keySet()) {
            dist.put(city, Double.MAX_VALUE);
        }
        dist.put(source, 0.0);

        // Priority queue: [weight, city]
        PriorityQueue<double[]> pq = new PriorityQueue<>(Comparator.comparingDouble(a -> a[0]));
        Map<String, Integer> cityIndex = new HashMap<>();
        List<String> cities = new ArrayList<>(adjacencyList.keySet());
        for (int i = 0; i < cities.size(); i++) cityIndex.put(cities.get(i), i);

        // Use string-indexed priority queue
        PriorityQueue<Map.Entry<Double, String>> minPQ = new PriorityQueue<>(
                Comparator.comparingDouble(Map.Entry::getKey));
        minPQ.offer(new AbstractMap.SimpleEntry<>(0.0, source));

        Set<String> visited = new HashSet<>();

        while (!minPQ.isEmpty()) {
            Map.Entry<Double, String> current = minPQ.poll();
            String city = current.getValue();

            if (visited.contains(city)) continue;
            visited.add(city);

            if (city.equals(destination)) break;

            for (Edge edge : adjacencyList.getOrDefault(city, new ArrayList<>())) {
                if (visited.contains(edge.neighbor)) continue;

                double weight = weightType.equals("distance") ? edge.distance : edge.cost;
                double newDist = dist.get(city) + weight;

                if (newDist < dist.getOrDefault(edge.neighbor, Double.MAX_VALUE)) {
                    dist.put(edge.neighbor, newDist);
                    prev.put(edge.neighbor, city);
                    minPQ.offer(new AbstractMap.SimpleEntry<>(newDist, edge.neighbor));
                }
            }
        }

        return reconstructPath(prev, source, destination);
    }

    /**
     * BFS - Least Number of Stops
     * Time Complexity: O(V + E)
     */
    public List<String> bfsLeastStops(String source, String destination) {
        Map<String, String> prev = new HashMap<>();
        Set<String> visited = new HashSet<>();
        Queue<String> queue = new LinkedList<>();

        queue.offer(source);
        visited.add(source);

        while (!queue.isEmpty()) {
            String current = queue.poll();

            if (current.equals(destination)) break;

            for (Edge edge : adjacencyList.getOrDefault(current, new ArrayList<>())) {
                if (!visited.contains(edge.neighbor)) {
                    visited.add(edge.neighbor);
                    prev.put(edge.neighbor, current);
                    queue.offer(edge.neighbor);
                }
            }
        }

        return reconstructPath(prev, source, destination);
    }

    private List<String> reconstructPath(Map<String, String> prev, String source, String destination) {
        List<String> path = new ArrayList<>();
        String current = destination;

        while (current != null && !current.equals(source)) {
            path.add(0, current);
            current = prev.get(current);
        }

        if (current == null) return new ArrayList<>(); // No path found
        path.add(0, source);
        return path;
    }

    /**
     * Calculate total distance, cost, time for a given path
     */
    public double[] calculatePathMetrics(List<String> path) {
        double totalDistance = 0, totalCost = 0, totalTime = 0;

        for (int i = 0; i < path.size() - 1; i++) {
            String from = path.get(i);
            String to = path.get(i + 1);

            for (Edge edge : adjacencyList.getOrDefault(from, new ArrayList<>())) {
                if (edge.neighbor.equals(to)) {
                    totalDistance += edge.distance;
                    totalCost += edge.cost;
                    totalTime += edge.time;
                    break;
                }
            }
        }

        return new double[]{totalDistance, totalCost, totalTime};
    }
}
