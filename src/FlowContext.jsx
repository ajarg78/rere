// src/FlowContext.js
import React, { createContext, useContext, useState } from 'react';

const FlowContext = createContext();

export function useFlow() {
  return useContext(FlowContext);
}

export function FlowProvider({ children, initialData }) {
  const [nodes, setNodes] = useState(initialData?.nodes || []);
  const [edges, setEdges] = useState(initialData?.edges || []);

  // helper to replace full diagram
  const loadFromJson = (obj) => {
    if (!obj) return;
    if (obj.nodes) setNodes(obj.nodes.map(n => ({ ...n })));
    if (obj.edges) setEdges(obj.edges.map(e => ({ ...e })));
  };

  const value = {
    nodes,
    setNodes,
    edges,
    setEdges,
    loadFromJson,
  };

  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}
