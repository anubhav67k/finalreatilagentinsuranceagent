import React from "react";

interface AgentSuggestion {
  agent: string;
  focus: string;
  needs: string;
}

interface AgentSuggestionsProps {
  suggestions: AgentSuggestion[];
  scenario?: string;
}

const AgentSuggestions: React.FC<AgentSuggestionsProps> = ({ suggestions, scenario }) => (
  <div style={{ background: '#23272c', borderRadius: 8, padding: 18, marginBottom: 18 }}>
    {scenario && (
      <div style={{ color: '#d7ff62', fontWeight: 700, marginBottom: 8 }}>
        Scenario: <span style={{ color: '#5ecaff' }}>{scenario}</span>
      </div>
    )}
    <h3 style={{ color: '#d7ff62', fontWeight: 700, marginBottom: 12 }}>Agent Suggestions</h3>
    {suggestions.length === 0 ? (
      <div style={{ color: '#fff' }}>No agent actions yet. Submit a scenario!</div>
    ) : (
      <ul style={{ color: '#fff', fontSize: 16, paddingLeft: 18 }}>
        {suggestions.map((s, idx) => (
          <li key={idx} style={{ marginBottom: 10 }}>
            <strong>{s.agent}:</strong>
            <div><b>Focus:</b> {s.focus}</div>
            <div><b>Needs:</b> {s.needs}</div>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default AgentSuggestions;
