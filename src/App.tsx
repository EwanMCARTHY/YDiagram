import React, { useState, useRef, useCallback } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  Panel,
} from 'reactflow';
import type { Connection, Node, ReactFlowInstance } from 'reactflow';
import 'reactflow/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import { toPng } from 'html-to-image';

import Sidebar from './components/Sidebar';
import { nodeTypes } from './components/nodes/ElectricalComponents';
import './index.css';

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'battery',
    data: { label: 'Battery' },
    position: { x: 250, y: 5 },
  },
];

const DnDFlow = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, type: 'straight' }, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowWrapper.current || !reactFlowInstance) {
        return;
      }

      const type = event.dataTransfer.getData('application/reactflow');

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: uuidv4(),
        type,
        position,
        data: { label: `${type}` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onExport = useCallback(() => {
    if (reactFlowWrapper.current === null) {
      return;
    }

    // We can use the class name to select the flow element
    // But better to use the wrapper or a specific ID if possible.
    // However, html-to-image works best on the viewport div of reactflow
    // Getting the .react-flow__viewport might be tricky via ref,
    // so let's try capturing the whole wrapper.

    // We need to ensure we capture the whole flow content.
    // Often it is better to use `getRectOfNodes` and set width/height,
    // or just capture the visible area.
    // For simplicity, let's capture the current view.

    toPng(reactFlowWrapper.current, { cacheBust: true, backgroundColor: '#fff' })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'circuit-diagram.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
      });
  }, [reactFlowWrapper]);

  return (
    <div className="dnd-flow">
      <ReactFlowProvider>
        <div className="reactflow-wrapper" style={{ display: 'flex', width: '100%', height: '100%' }}>
          <Sidebar />
          <div className="react-flow-wrapper" ref={reactFlowWrapper} style={{ height: '100%', width: '100%' }}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onInit={setReactFlowInstance}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={nodeTypes}
              fitView
              connectionMode={'loose' as any} // Allow target-to-target or source-to-source if needed, though we set handles strictly
            >
              <Controls />
              <Background />
              <MiniMap />
              <Panel position="top-right">
                <button onClick={onExport} style={{ padding: '8px 16px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #ccc', background: '#fff' }}>
                  Export Image
                </button>
              </Panel>
            </ReactFlow>
          </div>
        </div>
      </ReactFlowProvider>
    </div>
  );
};

export default DnDFlow;
