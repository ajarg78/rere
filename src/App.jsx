// src/App.js
import React, { useCallback } from 'react';
import {
  ReactFlow,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Controls,
  Background
} from '@xyflow/react';

import { FlowProvider, useFlow } from './FlowContext';
import Sidebar from './components/Sidebar';
import initialData from './metadata.json';
import '@xyflow/react/dist/style.css';
import './index.css';

function InnerFlow() {
  const { nodes, setNodes, edges, setEdges } = useFlow();

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), [setNodes]);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), [setEdges]);
  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  // double click deletes node (for quick demo)
  const onNodeDoubleClick = useCallback((evt, node) => {
    if (window.confirm(`Delete node ${node.data?.label || node.id}?`)) {
      setNodes(nds => nds.filter(n => n.id !== node.id));
      setEdges(eds => eds.filter(e => e.source !== node.id && e.target !== node.id));
    }
  }, [setNodes, setEdges]);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="flow-container">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeDoubleClick={onNodeDoubleClick}
          fitView
        >
          <Controls />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <FlowProvider initialData={initialData}>
      <InnerFlow />
    </FlowProvider>
  );
}
