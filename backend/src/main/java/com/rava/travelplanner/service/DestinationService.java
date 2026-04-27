package com.rava.travelplanner.service;

import com.rava.travelplanner.dsa.DestinationTree;
import com.rava.travelplanner.model.DestinationNode;
import com.rava.travelplanner.model.DsaInfo;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class DestinationService {

    private final DestinationTree destinationTree = new DestinationTree();

    public Map<String, Object> getDestinationTree() {
        DestinationNode root = destinationTree.getRoot();

        DsaInfo dsaInfo = new DsaInfo(
            "N-ary Tree",
            "Tree Traversal (DFS/BFS)",
            "Destinations are stored in an N-ary tree structure where each node can have multiple children. " +
            "The hierarchy is Country -> State -> City -> Attraction. DFS traversal is used to render " +
            "the full tree. This allows O(n) traversal and easy insertion of new destinations at any level.",
            "O(n) traversal where n = total nodes in tree"
        );

        Map<String, Object> response = new HashMap<>();
        response.put("tree", root);
        response.put("dsaInfo", dsaInfo);
        return response;
    }
}
