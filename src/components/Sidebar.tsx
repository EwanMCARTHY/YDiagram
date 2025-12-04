import React from 'react';

const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside>
      <div className="description">You can drag these nodes to the pane on the right.</div>

      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'resistor')} draggable>
        Resistor
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'capacitor')} draggable>
        Capacitor
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'inductor')} draggable>
        Inductor
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'battery')} draggable>
        Battery (Source)
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'switch')} draggable>
        Switch
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'lamp')} draggable>
        Lamp / LED
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'ground')} draggable>
        Ground
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'sensor')} draggable>
        Sensor
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'microcontroller')} draggable>
        Microcontroller
      </div>
    </aside>
  );
};

export default Sidebar;
