import React from 'react';

const NodesPanel = () => {
  // Handle drag start for node creation
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="nodes-panel">
      <h3>Nodes Panel</h3>

      {/* Message Node - Draggable */}
      <div
        className="node-item"
        onDragStart={(event) => onDragStart(event, 'textNode')}
        draggable
      >
        <div className="node-icon">💬</div>
        <span className="node-label">Message</span>
      </div>

      {/* Future node types can be added here */}
      {/* Example:
      <div
        className="node-item"
        onDragStart={(event) => onDragStart(event, 'imageNode')}
        draggable
      >
        <div className="node-icon">🖼️</div>
        <span className="node-label">Image</span>
      </div>
      */}
    </div>
  );
};

export default NodesPanel;