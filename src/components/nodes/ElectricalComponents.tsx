import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';

const nodeStyle = {
  padding: '10px',
  borderRadius: '5px',
  background: '#fff',
  border: '1px solid #777',
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '60px',
};

const labelStyle = {
  marginTop: '5px',
  fontSize: '10px',
  color: '#555',
};

// SVG Components for Schematic Symbols

const ResistorIcon = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M0 10 H5 L10 2 L15 18 L20 2 L25 18 L30 2 L35 10 H40" />
  </svg>
);

const CapacitorIcon = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M0 10 H15 M25 10 H40 M15 0 V20 M25 0 V20" />
  </svg>
);

const InductorIcon = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M0 10 H5 Q10 0 15 10 T25 10 T35 10 H40" />
  </svg>
);

const BatteryIcon = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M0 10 H15 M25 10 H40 M15 5 V15 M25 0 V20" />
    <text x="8" y="8" fontSize="8" stroke="none" fill="#666">+</text>
  </svg>
);

const SwitchIcon = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M0 10 H10 L25 2 M25 10 H40" />
    <circle cx="10" cy="10" r="2" fill="currentColor" />
    <circle cx="25" cy="10" r="2" fill="currentColor" />
  </svg>
);

const LampIcon = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="0" y1="10" x2="12" y2="10" />
    <line x1="28" y1="10" x2="40" y2="10" />
    <circle cx="20" cy="10" r="8" />
    <path d="M16 14 L24 6 M16 6 L24 14" />
  </svg>
);

const GroundIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 0 V10 M0 10 H20 M5 14 H15 M8 18 H12" />
  </svg>
);

// Generic Two-Pin Component Node
const TwoPinNode = ({ icon: Icon, label }: NodeProps['data'] & { icon: React.FC, label: string }) => {
  return (
    <div style={nodeStyle}>
      <Handle type="target" position={Position.Left} style={{ background: '#555' }} />
      <Icon />
      <div style={labelStyle}>{label}</div>
      <Handle type="source" position={Position.Right} style={{ background: '#555' }} />
    </div>
  );
};

// Ground Node (1 Pin)
export const GroundNode = memo(({ data }: NodeProps) => {
  return (
    <div style={{ ...nodeStyle, border: 'none', background: 'transparent' }}>
       <Handle type="target" position={Position.Top} style={{ background: '#555' }} />
       <GroundIcon />
       {data.label && <div style={labelStyle}>{data.label}</div>}
    </div>
  );
});

export const ResistorNode = memo((props: NodeProps) => <TwoPinNode {...props} icon={ResistorIcon} label={props.data.label || 'Resistor'} />);
export const CapacitorNode = memo((props: NodeProps) => <TwoPinNode {...props} icon={CapacitorIcon} label={props.data.label || 'Capacitor'} />);
export const InductorNode = memo((props: NodeProps) => <TwoPinNode {...props} icon={InductorIcon} label={props.data.label || 'Inductor'} />);
export const BatteryNode = memo((props: NodeProps) => <TwoPinNode {...props} icon={BatteryIcon} label={props.data.label || 'Battery'} />);
export const SwitchNode = memo((props: NodeProps) => <TwoPinNode {...props} icon={SwitchIcon} label={props.data.label || 'Switch'} />);
export const LampNode = memo((props: NodeProps) => <TwoPinNode {...props} icon={LampIcon} label={props.data.label || 'Lamp'} />);

export const nodeTypes = {
  resistor: ResistorNode,
  capacitor: CapacitorNode,
  inductor: InductorNode,
  battery: BatteryNode,
  switch: SwitchNode,
  lamp: LampNode,
  ground: GroundNode,
};
