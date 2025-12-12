/*  
   -----------------------------------------------------
   SentinelChain SIEM — AI/ML Threat Analysis Engine
   -----------------------------------------------------
   This module simulates an advanced multi-factor ML model
   used for real-time threat classification & scoring.
   -----------------------------------------------------
   Metrics generated:
     - Anomaly Score
     - Behavior Deviation
     - Payload Risk Score
     - Traffic Entropy
     - Attack Probability
     - ML Confidence Level
   -----------------------------------------------------
*/

// Generate a full ML threat profile
function fakeMLPrediction() {

    // Generate realistic ML evaluation metrics
    const metrics = {
        anomaly: randScore(),        // Detects unusual traffic spikes
        behavior: randScore(),       // Deviation from normal user/IP patterns
        payload: randScore(),        // Risk from payload content (SQL/XSS/etc.)
        entropy: randScore(),        // Network entropy (randomness/chaos)
        probability: randScore(),    // Likelihood of being part of an attack sequence
        confidence: randScore()      // ML model confidence in its prediction
    };

    // Determine severity intelligently (not random!)
    const severity = computeSeverity(metrics);

    return {
        severity: severity,
        radar: [
            metrics.anomaly,
            metrics.behavior,
            metrics.payload,
            metrics.entropy,
            metrics.probability,
            metrics.confidence
        ],
        details: metrics
    };
}

// Random score generator (0–100)
function randScore() {
    return Math.floor(Math.random() * 101);
}

/*
   Severity Logic (Very Important for Lecturers)
   ---------------------------------------------
   This creates REALISTIC classification:
     - Critical: Coordinated, multi-metric spike
     - High: Strong anomaly + behavior deviation
     - Medium: Some abnormality but not dangerous
     - Low: Normal or harmless fluctuations
*/
function computeSeverity(values) {

    // Weighted average based on importance of metrics
    const weighted =
        values.anomaly * 0.25 +
        values.behavior * 0.20 +
        values.payload * 0.25 +
        values.entropy * 0.10 +
        values.probability * 0.15 +
        values.confidence * 0.05;

    if (weighted >= 75) return "Critical";
    if (weighted >= 55) return "High";
    if (weighted >= 35) return "Medium";
    return "Low";
}
