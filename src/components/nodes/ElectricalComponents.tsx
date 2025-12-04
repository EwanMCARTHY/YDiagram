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

const SensorIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="5" width="20" height="20" rx="3" />
    <path d="M15 10 V20 M10 15 H20" />
  </svg>
);

const MicrocontrollerIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="5" width="30" height="30" rx="2" fill="#eee" />
        <rect x="12" y="12" width="16" height="16" fill="#333" />
    </svg>
)


// Generic Two-Pin Component Node
const TwoPinNode = ({ icon: Icon, label }: NodeProps['data'] & { icon: React.FC, label: string }) => {
  return (
    <div style={nodeStyle}>
      <Handle type="target" position={Position.Left} style={{ background: '#555', width: '8px', height: '8px' }} />
      <Icon />
      <div style={labelStyle}>{label}</div>
      <Handle type="source" position={Position.Right} style={{ background: '#555', width: '8px', height: '8px' }} />
    </div>
  );
};

// Ground Node (1 Pin)
export const GroundNode = memo(({ data }: NodeProps) => {
  return (
    <div style={{ ...nodeStyle, border: 'none', background: 'transparent' }}>
       <Handle type="target" position={Position.Top} style={{ background: '#555', width: '8px', height: '8px' }} />
       <GroundIcon />
       {data.label && <div style={labelStyle}>{data.label}</div>}
    </div>
  );
});

// Sensor Node (3 Pins: VCC, GND, OUT)
export const SensorNode = memo(({ data }: NodeProps) => {
    return (
        <div style={nodeStyle}>
            <div style={{display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-start', position: 'absolute', top: 0, bottom: 0, left: '-4px', justifyContent: 'space-around'}}>
                 <Handle type="target" position={Position.Left} id="vcc" style={{ background: '#d00', width: '8px', height: '8px', position: 'relative', left: 0 }} />
                 <Handle type="target" position={Position.Left} id="gnd" style={{ background: '#000', width: '8px', height: '8px', position: 'relative', left: 0 }} />
            </div>

            <SensorIcon />
            <div style={labelStyle}>{data.label || 'Sensor'}</div>

            <Handle type="source" position={Position.Right} id="out" style={{ background: '#0d0', width: '8px', height: '8px' }} />
        </div>
    );
});

// Microcontroller Node (Generic Layout)
export const MicrocontrollerNode = memo(({ data }: NodeProps) => {
    return (
        <div style={{...nodeStyle, padding: '20px', minWidth: '80px'}}>
             {/* Left side pins */}
            <div style={{position: 'absolute', left: '-4px', top: '10px', bottom: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                 <Handle type="target" position={Position.Left} id="p1" style={{ background: '#555', width: '8px', height: '8px', position: 'relative', left: 0 }} />
                 <Handle type="target" position={Position.Left} id="p2" style={{ background: '#555', width: '8px', height: '8px', position: 'relative', left: 0 }} />
                 <Handle type="target" position={Position.Left} id="p3" style={{ background: '#555', width: '8px', height: '8px', position: 'relative', left: 0 }} />
            </div>

             {/* Right side pins */}
            <div style={{position: 'absolute', right: '-4px', top: '10px', bottom: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                 <Handle type="source" position={Position.Right} id="p4" style={{ background: '#555', width: '8px', height: '8px', position: 'relative', right: 0 }} />
                 <Handle type="source" position={Position.Right} id="p5" style={{ background: '#555', width: '8px', height: '8px', position: 'relative', right: 0 }} />
                 <Handle type="source" position={Position.Right} id="p6" style={{ background: '#555', width: '8px', height: '8px', position: 'relative', right: 0 }} />
            </div>

            <MicrocontrollerIcon />
            <div style={labelStyle}>{data.label || 'MCU'}</div>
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
  sensor: SensorNode,
  microcontroller: MicrocontrollerNode
};
