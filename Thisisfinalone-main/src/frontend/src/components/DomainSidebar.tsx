import React from "react";

const domains = [
  { key: "ai", label: "AI Integration" },
  { key: "retail", label: "Retail" },
  { key: "insurance", label: "Insurance" }
];

interface DomainSidebarProps {
  selectedDomain: string;
  onSelect: (domain: string) => void;
}

const DomainSidebar: React.FC<DomainSidebarProps> = ({ selectedDomain, onSelect }) => {
  return (
    <div style={{
      width: 60,
      background: '#181c1f',
      color: '#d7ff62',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: 24,
      height: '100vh',
      fontWeight: 700,
      letterSpacing: 1
    }}>
      <div style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', marginBottom: 48, fontSize: 18 }}>
        Domains
      </div>
      {domains.map(domain => (
        <button
          key={domain.key}
          onClick={() => onSelect(domain.key)}
          style={{
            background: selectedDomain === domain.key ? '#d7ff62' : 'transparent',
            color: selectedDomain === domain.key ? '#181c1f' : '#d7ff62',
            border: 'none',
            borderRadius: 8,
            marginBottom: 24,
            padding: '10px 8px',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: 14,
            width: 40
          }}
        >
          {domain.label[0]}
        </button>
      ))}
    </div>
  );
};

export default DomainSidebar;
