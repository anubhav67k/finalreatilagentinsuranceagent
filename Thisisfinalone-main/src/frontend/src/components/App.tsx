import React, { useEffect, useState } from "react";
import { AgentPreview } from "./agents/AgentPreview";
import { ThemeProvider } from "./core/theme/ThemeProvider";
import DomainSidebar from "./DomainSidebar";
import ScenarioInput from "./ScenarioInput";
import AgentSuggestions from "./AgentSuggestions";
import AgentGraph from "./AgentGraph";

const App: React.FC = () => {
  // State to store the agent details
  const [agentDetails, setAgentDetails] = useState({
    id: "loading",
    object: "agent",
    created_at: Date.now(),
    name: "Loading...",
    description: "Loading agent details...",
    model: "default",
    metadata: {
      logo: "robot",
    },
  });

  // Fetch agent details when component mounts
  useEffect(() => {
    const fetchAgentDetails = async () => {
      try {
        const response = await fetch("/agent", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });

        if (response.ok) {
          const data = await response.json();
          console.log(
            "Agent details fetched successfully:",
            JSON.stringify(data)
          );
          console.log(
            "Agent details fetched successfully 2:",
            JSON.stringify(response)
          );
          setAgentDetails(data);
        } else {
          console.error("Failed to fetch agent details");
          // Set fallback data if fetch fails
          setAgentDetails({
            id: "fallback",
            object: "agent",
            created_at: Date.now(),
            name: "AI Agent",
            description: "Could not load agent details",
            model: "default",
            metadata: {
              logo: "robot",
            },
          });
        }
      } catch (error) {
        console.error("Error fetching agent details:", error);
        // Set fallback data if fetch fails
        setAgentDetails({
          id: "error",
          object: "agent",
          created_at: Date.now(),
          name: "AI Agent",
          description: "Error loading agent details",
          model: "default",
          metadata: {
            logo: "robot",
          },
        });
      }
    };

    fetchAgentDetails();
  }, []);

  // State for selected domain
  const [selectedDomain, setSelectedDomain] = useState<string>("ai");
  // State for scenario and agent suggestions/logs and graph
  const [scenario, setScenario] = useState<string>("");
  const [agentSuggestions, setAgentSuggestions] = useState<any[]>([]);
  const [graphNodes, setGraphNodes] = useState<any[]>([]);
  const [graphEdges, setGraphEdges] = useState<any[]>([]);
  const [currentAgentId, setCurrentAgentId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  // Handle scenario submission
  const handleScenarioSubmit = async (sc: string) => {
    setScenario(sc);
    setLoading(true);
    try {
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: sc, domain: selectedDomain })
      });
      const data = await res.json();
      setAgentSuggestions(data.suggestions || []);
      setGraphNodes(data.graph?.nodes || []);
      setGraphEdges(data.graph?.edges || []);
      setCurrentAgentId(data.graph?.currentAgentId);
    } catch (err) {
      setAgentSuggestions([]);
      setGraphNodes([]);
      setGraphEdges([]);
      setCurrentAgentId(undefined);
    }
    setLoading(false);
  };

  // Helper for dynamic header
  const getHeader = () => {
    switch (selectedDomain) {
      case "retail":
        return (
          <>
            <h1 style={{ color: '#d7ff62', fontWeight: 700, fontSize: 32, marginBottom: 0 }}>Agentic AI Retail Optimization</h1>
            <span style={{ color: '#fff', fontWeight: 400, fontSize: 18 }}>– Multi-Agent Network</span>
          </>
        );
      case "insurance":
        return (
          <>
            <h1 style={{ color: '#d7ff62', fontWeight: 700, fontSize: 32, marginBottom: 0 }}>Agentic AI Insurance Optimization</h1>
            <span style={{ color: '#fff', fontWeight: 400, fontSize: 18 }}>– Multi-Agent Network</span>
          </>
        );
      default:
        return (
          <>
            <h1 style={{ color: '#d7ff62', fontWeight: 700, fontSize: 32, marginBottom: 0 }}>Simple AI Integration</h1>
            <span style={{ color: '#fff', fontWeight: 400, fontSize: 18 }}>– Chat with AI</span>
          </>
        );
    }
  };

  return (
    <ThemeProvider>
      <div style={{ display: 'flex', height: '100vh', background: '#222629' }}>
        <DomainSidebar selectedDomain={selectedDomain} onSelect={setSelectedDomain} />
        <div style={{ flex: 1, padding: '32px 48px', overflowY: 'auto' }}>
          <div style={{ marginBottom: 32 }}>{getHeader()}</div>
          {/* Domain-specific UI goes here */}
          {selectedDomain === "ai" && (
            <div>
              {/* Existing AI Integration UI (chat, etc.) */}
              <AgentPreview resourceId="sample-resource-id" agentDetails={agentDetails} />
            </div>
          )}
          {selectedDomain === "retail" && (
            <div>
              <ScenarioInput domain={selectedDomain} onSubmit={handleScenarioSubmit} />
              {loading && <div style={{ color: '#d7ff62', marginBottom: 10 }}>Loading agent response...</div>}
              <AgentSuggestions suggestions={agentSuggestions} scenario={scenario} />
              <AgentGraph nodes={graphNodes} edges={graphEdges} currentAgentId={currentAgentId} />
            </div>
          )}
          {selectedDomain === "insurance" && (
            <div>
              <ScenarioInput domain={selectedDomain} onSubmit={handleScenarioSubmit} />
              {loading && <div style={{ color: '#d7ff62', marginBottom: 10 }}>Loading agent response...</div>}
              <AgentSuggestions suggestions={agentSuggestions} scenario={scenario} />
              <AgentGraph nodes={graphNodes} edges={graphEdges} currentAgentId={currentAgentId} />
            </div>
          )}
        </div>
      </div>
    </ThemeProvider>
  );
          resourceId="sample-resource-id"
          agentDetails={agentDetails}
        />
      </div>
    </ThemeProvider>
  );
};

export default App;
