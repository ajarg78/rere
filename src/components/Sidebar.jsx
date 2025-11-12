// src/Sidebar.js
import React, { useState } from 'react';
import { useFlow } from '../FlowContext';
import NodeForm from './NodeForm';
import EdgeForm from './EdgeForm';

export default function Sidebar() {
  const { nodes, edges, setNodes, setEdges, loadFromJson } = useFlow();
  const [jsonText, setJsonText] = useState('');
  const [editingNode, setEditingNode] = useState(null);
  const [editingEdge, setEditingEdge] = useState(null);

  // add a simple node with random id and default pos
  const addNode = () => {
    const id = `${Date.now()}`;
    const newNode = {
      id,
      data: { label: `Node ${nodes.length + 1}` },
      position: { x: 50 + nodes.length * 20, y: 50 + nodes.length * 20 },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const removeSelected = (id) => {
    setNodes((nds) => nds.filter(n => n.id !== id));
    setEdges((eds) => eds.filter(e => e.source !== id && e.target !== id));
  };

  const exportJson = () => {
    const payload = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'diagram.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = () => {
    try {
      const obj = JSON.parse(jsonText);
      if (!obj.nodes || !obj.edges) {
        alert('JSON must contain nodes and edges arrays');
        return;
      }
      loadFromJson(obj);
    } catch (err) {
      alert('Invalid JSON: ' + err.message);
    }
  };

  const addEdgePrompt = () => {
    const src = prompt('Source node id?');
    const tgt = prompt('Target node id?');
    if (!src || !tgt) return;
    const id = `e-${Date.now()}`;
    setEdges((eds) => [...eds, { id, source: src, target: tgt }]);
  };

  return (
    <aside className="sidebar">
      <h3>Diagram Controls</h3>
      <button onClick={addNode} className="btn">Add Node</button>
      <button onClick={addEdgePrompt} className="btn">Add Edge (by id)</button>
      <button onClick={exportJson} className="btn">Export JSON</button>

      <hr />
      <div>
        <h4>Edit node</h4>
        <select onChange={(e) => setEditingNode(e.target.value)} value={editingNode || ''}>
          <option value="">— select node —</option>
          {nodes.map(n => <option key={n.id} value={n.id}>{n.data?.label || n.id}</option>)}
        </select>
        {editingNode && <NodeForm nodeId={editingNode} onClose={() => setEditingNode(null)} />}
      </div>

      <hr />
      <div>
        <h4>Edit edge</h4>
        <select onChange={(e) => setEditingEdge(e.target.value)} value={editingEdge || ''}>
          <option value="">— select edge —</option>
          {edges.map(e => <option key={e.id} value={e.id}>{e.id} ({e.source} → {e.target})</option>)}
        </select>
        {editingEdge && <EdgeForm edgeId={editingEdge} onClose={() => setEditingEdge(null)} />}
      </div>

      <hr />
      <div>
        <h4>Import JSON</h4>
        <textarea value={jsonText} onChange={(e) => setJsonText(e.target.value)} rows={8} className="textarea" />
        <button onClick={importJson} className="btn">Load JSON</button>
      </div>

      <hr />
      <div>
        <h4>Quick actions</h4>
        <p>Remove node by id:</p>
        <input placeholder="node id" id="rmid" className="input" />
        <button className="btn" onClick={() => {
          const id = document.getElementById('rmid').value.trim();
          if (id) removeSelected(id);
        }}>Remove</button>
      </div>

      <hr />
      <small>Nodes: {nodes.length} · Edges: {edges.length}</small>
    </aside>
  );
}


