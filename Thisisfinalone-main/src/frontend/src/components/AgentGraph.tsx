import React from "react";
import ReactFlow, { MiniMap, Controls, Background, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

interface AgentGraphProps {
  nodes: Node[];
  edges: Edge[];
  currentAgentId?: string;
}

const AgentGraph: React.FC<AgentGraphProps> = ({ nodes, edges, currentAgentId }) => {
  // Highlight the current agent node
  const styledNodes = nodes.map(node => ({
    ...node,
    style: node.id === currentAgentId ? {
      ...node.style,
      border: '3px solid #d7ff62',
      background: '#333',
      color: '#d7ff62',
      fontWeight: 700
    } : node.style
  }));

  return (
    <div style={{ height: 400, background: '#191c1f', borderRadius: 8, marginBottom: 18 }}>
      <ReactFlow
        nodes={styledNodes}
        edges={edges}
        fitView
        style={{ background: '#191c1f' }}
      >
        <MiniMap />
        <Controls />
        <Background color="#222" gap={16} />
      </ReactFlow>
    </div>
  );
};

export default AgentGraph;
