// src/components/EdgeForm.js
import React from 'react';
import { useFlow } from '../FlowContext';

export default function EdgeForm({ edgeId, onClose }) {
  const { edges, setEdges } = useFlow();
  const edge = edges.find(e => e.id === edgeId);
  if (!edge) return null;

  const onSave = (e) => {
    e.preventDefault();
    const source = e.target.source.value;
    const target = e.target.target.value;
    setEdges(eds => eds.map(ed => ed.id === edgeId ? { ...ed, source, target } : ed));
    if (onClose) onClose();
  };

  return (
    <form onSubmit={onSave} style={{marginTop:8}}>
      <div>
        <label>Source</label>
        <input name="source" defaultValue={edge.source || ''} style={{width:'100%'}}/>
      </div>
      <div style={{marginTop:8}}>
        <label>Target</label>
        <input name="target" defaultValue={edge.target || ''} style={{width:'100%'}}/>
      </div>
      <div style={{marginTop:8}}>
        <button type="submit" style={{padding:'6px 10px'}}>Save</button>
      </div>
    </form>
  );
}
