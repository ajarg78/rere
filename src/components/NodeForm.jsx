// src/NodeForm.js
import React from 'react';
import { useFlow } from '../FlowContext';

export default function NodeForm({ nodeId, onClose }) {
  const { nodes, setNodes } = useFlow();
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return null;

  const onSave = (e) => {
    e.preventDefault();
    const label = e.target.label.value;
    const x = parseFloat(e.target.x.value);
    const y = parseFloat(e.target.y.value);
    setNodes(nds => nds.map(n => n.id === nodeId ? { ...n, data: {...n.data, label}, position: { x, y } } : n));
    if (onClose) onClose();
  };

  return (
    <form onSubmit={onSave} style={{marginTop:8}}>
      <div>
        <label>Label</label>
        <input name="label" defaultValue={node.data?.label || ''} style={{width:'100%'}}/>
      </div>
      <div style={{display:'flex', gap:8, marginTop:8}}>
        <div style={{flex:1}}>
          <label>X</label>
          <input name="x" defaultValue={node.position?.x || 0} />
        </div>
        <div style={{flex:1}}>
          <label>Y</label>
          <input name="y" defaultValue={node.position?.y || 0} />
        </div>
      </div>
      <div style={{marginTop:8}}>
        <button type="submit" style={{padding:'6px 10px'}}>Save</button>
      </div>
    </form>
  );
}
