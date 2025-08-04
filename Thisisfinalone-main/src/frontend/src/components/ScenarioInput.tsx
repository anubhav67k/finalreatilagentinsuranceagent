import React, { useState } from "react";

interface ScenarioInputProps {
  domain: string;
  onSubmit: (scenario: string) => void;
}

const demoScenarios: Record<string, string[]> = {
  ai: [
    "What is the weather today?",
    "Tell me a joke.",
    "Summarize this article."
  ],
  retail: [
    "How can we increase online sales?",
    "What are the top-selling products this month?",
    "How can we reduce return rates?"
  ],
  insurance: [
    "How can we streamline the claims process?",
    "What are common fraud indicators?",
    "How to improve customer satisfaction in insurance?"
  ]
};

const ScenarioInput: React.FC<ScenarioInputProps> = ({ domain, onSubmit }) => {
  const [scenario, setScenario] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (scenario.trim()) {
      onSubmit(scenario);
      setScenario("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10, marginBottom: 18 }}>
      <select
        value={scenario}
        onChange={e => setScenario(e.target.value)}
        style={{ padding: 8, borderRadius: 6 }}
      >
        <option value="">Select a scenario...</option>
        {demoScenarios[domain]?.map((sc, idx) => (
          <option key={idx} value={sc}>{sc}</option>
        ))}
      </select>
      <input
        type="text"
        value={scenario}
        onChange={e => setScenario(e.target.value)}
        placeholder="Or type your own scenario..."
        style={{ flex: 1, padding: 8, borderRadius: 6 }}
      />
      <button type="submit" style={{ padding: '8px 20px', borderRadius: 6 }}>Send</button>
    </form>
  );
};

export default ScenarioInput;
