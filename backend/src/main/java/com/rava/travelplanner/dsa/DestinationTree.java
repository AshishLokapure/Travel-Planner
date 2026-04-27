package com.rava.travelplanner.dsa;

import com.rava.travelplanner.model.DestinationNode;
import java.util.ArrayList;
import java.util.List;

/**
 * Destination Tree using N-ary Tree structure.
 * Represents hierarchical destination data:
 * Country -> State -> City -> Attraction
 * 
 * Time Complexity:
 * - Build: O(n)
 * - Traversal (DFS/BFS): O(n)
 * - Search: O(n)
 */
public class DestinationTree {

    private DestinationNode root;

    public DestinationTree() {
        this.root = buildIndiaTree();
    }

    private DestinationNode buildIndiaTree() {
        // Maharashtra
        List<DestinationNode> puneAttractions = new ArrayList<>();
        puneAttractions.add(new DestinationNode("Shaniwar Wada", "attraction", new ArrayList<>()));
        puneAttractions.add(new DestinationNode("Aga Khan Palace", "attraction", new ArrayList<>()));
        puneAttractions.add(new DestinationNode("Sinhagad Fort", "attraction", new ArrayList<>()));

        List<DestinationNode> mumbaiAttractions = new ArrayList<>();
        mumbaiAttractions.add(new DestinationNode("Gateway of India", "attraction", new ArrayList<>()));
        mumbaiAttractions.add(new DestinationNode("Marine Drive", "attraction", new ArrayList<>()));
        mumbaiAttractions.add(new DestinationNode("Elephanta Caves", "attraction", new ArrayList<>()));

        List<DestinationNode> nashikAttractions = new ArrayList<>();
        nashikAttractions.add(new DestinationNode("Trimbakeshwar Temple", "attraction", new ArrayList<>()));
        nashikAttractions.add(new DestinationNode("Sula Vineyards", "attraction", new ArrayList<>()));

        List<DestinationNode> mahaCities = new ArrayList<>();
        mahaCities.add(new DestinationNode("Pune", "city", puneAttractions));
        mahaCities.add(new DestinationNode("Mumbai", "city", mumbaiAttractions));
        mahaCities.add(new DestinationNode("Nashik", "city", nashikAttractions));

        // Goa
        List<DestinationNode> panajiAttractions = new ArrayList<>();
        panajiAttractions.add(new DestinationNode("Calangute Beach", "attraction", new ArrayList<>()));
        panajiAttractions.add(new DestinationNode("Dudhsagar Falls", "attraction", new ArrayList<>()));
        panajiAttractions.add(new DestinationNode("Basilica of Bom Jesus", "attraction", new ArrayList<>()));

        List<DestinationNode> goaCities = new ArrayList<>();
        goaCities.add(new DestinationNode("Panaji", "city", panajiAttractions));

        // Karnataka
        List<DestinationNode> bengaluruAttractions = new ArrayList<>();
        bengaluruAttractions.add(new DestinationNode("Lalbagh Botanical Garden", "attraction", new ArrayList<>()));
        bengaluruAttractions.add(new DestinationNode("Vidhana Soudha", "attraction", new ArrayList<>()));
        bengaluruAttractions.add(new DestinationNode("Cubbon Park", "attraction", new ArrayList<>()));

        List<DestinationNode> karnatakaACities = new ArrayList<>();
        karnatakaACities.add(new DestinationNode("Bengaluru", "city", bengaluruAttractions));

        // Kerala
        List<DestinationNode> kochiAttractions = new ArrayList<>();
        kochiAttractions.add(new DestinationNode("Fort Kochi", "attraction", new ArrayList<>()));
        kochiAttractions.add(new DestinationNode("Mattancherry Palace", "attraction", new ArrayList<>()));
        kochiAttractions.add(new DestinationNode("Chinese Fishing Nets", "attraction", new ArrayList<>()));

        List<DestinationNode> keralaCities = new ArrayList<>();
        keralaCities.add(new DestinationNode("Kochi", "city", kochiAttractions));

        // Rajasthan
        List<DestinationNode> jaipurAttractions = new ArrayList<>();
        jaipurAttractions.add(new DestinationNode("Amber Fort", "attraction", new ArrayList<>()));
        jaipurAttractions.add(new DestinationNode("Hawa Mahal", "attraction", new ArrayList<>()));
        jaipurAttractions.add(new DestinationNode("City Palace", "attraction", new ArrayList<>()));

        List<DestinationNode> rajasthanCities = new ArrayList<>();
        rajasthanCities.add(new DestinationNode("Jaipur", "city", jaipurAttractions));

        // Delhi
        List<DestinationNode> delhiAttractions = new ArrayList<>();
        delhiAttractions.add(new DestinationNode("Red Fort", "attraction", new ArrayList<>()));
        delhiAttractions.add(new DestinationNode("Qutub Minar", "attraction", new ArrayList<>()));
        delhiAttractions.add(new DestinationNode("India Gate", "attraction", new ArrayList<>()));

        List<DestinationNode> delhiCities = new ArrayList<>();
        delhiCities.add(new DestinationNode("Delhi", "city", delhiAttractions));

        // States
        List<DestinationNode> states = new ArrayList<>();
        states.add(new DestinationNode("Maharashtra", "state", mahaCities));
        states.add(new DestinationNode("Goa", "state", goaCities));
        states.add(new DestinationNode("Karnataka", "state", karnatakaACities));
        states.add(new DestinationNode("Kerala", "state", keralaCities));
        states.add(new DestinationNode("Rajasthan", "state", rajasthanCities));
        states.add(new DestinationNode("Delhi", "state", delhiCities));

        return new DestinationNode("India", "country", states);
    }

    public DestinationNode getRoot() {
        return root;
    }

    /**
     * DFS traversal to find a node by name
     */
    public DestinationNode findNode(String name) {
        return dfsFind(root, name);
    }

    private DestinationNode dfsFind(DestinationNode node, String name) {
        if (node.getName().equalsIgnoreCase(name)) return node;
        if (node.getChildren() != null) {
            for (DestinationNode child : node.getChildren()) {
                DestinationNode result = dfsFind(child, name);
                if (result != null) return result;
            }
        }
        return null;
    }
}
