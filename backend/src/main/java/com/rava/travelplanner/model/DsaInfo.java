package com.rava.travelplanner.model;

public class DsaInfo {
    private String dsaUsed;
    private String algorithmUsed;
    private String explanation;
    private String timeComplexity;

    public DsaInfo() {}

    public DsaInfo(String dsaUsed, String algorithmUsed, String explanation, String timeComplexity) {
        this.dsaUsed = dsaUsed;
        this.algorithmUsed = algorithmUsed;
        this.explanation = explanation;
        this.timeComplexity = timeComplexity;
    }

    public String getDsaUsed() { return dsaUsed; }
    public void setDsaUsed(String dsaUsed) { this.dsaUsed = dsaUsed; }

    public String getAlgorithmUsed() { return algorithmUsed; }
    public void setAlgorithmUsed(String algorithmUsed) { this.algorithmUsed = algorithmUsed; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getTimeComplexity() { return timeComplexity; }
    public void setTimeComplexity(String timeComplexity) { this.timeComplexity = timeComplexity; }
}
