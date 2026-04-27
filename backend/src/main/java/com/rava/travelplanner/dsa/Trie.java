package com.rava.travelplanner.dsa;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Trie (Prefix Tree) implementation for city/place search suggestions.
 * 
 * Each node stores a character and whether it marks the end of a word.
 * 
 * Time Complexity:
 * - Insert: O(L) where L = length of word
 * - Search/Prefix: O(L)
 * - Suggestions: O(L + matches)
 */
public class Trie {

    private static class TrieNode {
        Map<Character, TrieNode> children = new HashMap<>();
        boolean isEndOfWord = false;
        String fullWord = null; // store full word at end node
    }

    private final TrieNode root = new TrieNode();

    /**
     * Insert a word into the Trie
     */
    public void insert(String word) {
        TrieNode current = root;
        String lower = word.toLowerCase();
        for (char ch : lower.toCharArray()) {
            current.children.putIfAbsent(ch, new TrieNode());
            current = current.children.get(ch);
        }
        current.isEndOfWord = true;
        current.fullWord = word; // preserve original casing
    }

    /**
     * Get all words starting with the given prefix
     */
    public List<String> getSuggestions(String prefix) {
        List<String> results = new ArrayList<>();
        TrieNode current = root;
        String lower = prefix.toLowerCase();

        for (char ch : lower.toCharArray()) {
            if (!current.children.containsKey(ch)) {
                return results; // no matches
            }
            current = current.children.get(ch);
        }

        // DFS from current node to collect all words
        collectWords(current, results);
        return results;
    }

    private void collectWords(TrieNode node, List<String> results) {
        if (node.isEndOfWord && node.fullWord != null) {
            results.add(node.fullWord);
        }
        for (TrieNode child : node.children.values()) {
            collectWords(child, results);
        }
    }

    /**
     * Check if a word exists in the Trie
     */
    public boolean search(String word) {
        TrieNode current = root;
        for (char ch : word.toLowerCase().toCharArray()) {
            if (!current.children.containsKey(ch)) return false;
            current = current.children.get(ch);
        }
        return current.isEndOfWord;
    }

    /**
     * Check if any word starts with the given prefix
     */
    public boolean startsWith(String prefix) {
        TrieNode current = root;
        for (char ch : prefix.toLowerCase().toCharArray()) {
            if (!current.children.containsKey(ch)) return false;
            current = current.children.get(ch);
        }
        return true;
    }
}
