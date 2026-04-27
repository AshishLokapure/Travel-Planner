package com.rava.travelplanner.model;

import java.util.List;

public class DestinationNode {
    private String name;
    private String type; // country, state, city, attraction
    private List<DestinationNode> children;

    public DestinationNode() {}

    public DestinationNode(String name, String type, List<DestinationNode> children) {
        this.name = name;
        this.type = type;
        this.children = children;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public List<DestinationNode> getChildren() { return children; }
    public void setChildren(List<DestinationNode> children) { this.children = children; }
}
