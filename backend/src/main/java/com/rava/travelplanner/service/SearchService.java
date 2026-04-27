package com.rava.travelplanner.service;

import com.rava.travelplanner.data.MockData;
import com.rava.travelplanner.dsa.Trie;
import com.rava.travelplanner.model.DsaInfo;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SearchService {

    private final Trie trie;

    public SearchService() {
        this.trie = new Trie();
        // Pre-load all searchable terms into Trie at startup
        for (String term : MockData.getSearchableTerms()) {
            trie.insert(term);
        }
    }

    public Map<String, Object> search(String query) {
        List<String> suggestions = trie.getSuggestions(query);

        DsaInfo dsaInfo = new DsaInfo(
            "Trie (Prefix Tree)",
            "Prefix-Based Search",
            "All city names and attractions are pre-loaded into a Trie data structure at server startup. " +
            "Each character in the query is used to traverse the Trie's children map. " +
            "Once the prefix node is reached, DFS collects all words below it. " +
            "This gives O(L) lookup time where L is the prefix length, regardless of the number of cities.",
            "Prefix lookup: O(L), Collect suggestions: O(matches)"
        );

        Map<String, Object> response = new HashMap<>();
        response.put("query", query);
        response.put("suggestions", suggestions);
        response.put("count", suggestions.size());
        response.put("dsaInfo", dsaInfo);
        return response;
    }
}
