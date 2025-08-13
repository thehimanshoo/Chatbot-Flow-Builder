import React from 'react';

const SettingsPanel = ({ selectedNode, onNodeChange, onBack }) => {
  // Handle text change in the settings panel
  const handleTextChange = (event) => {
    const newLabel = event.target.value;
    onNodeChange({
      ...selectedNode,
      data: {
        ...selectedNode.data,
        label: newLabel
      }
    });
  };

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <button className="back-button" onClick={onBack}>
          ←
        </button>
        <h3 className="settings-title">Message</h3>
      </div>

      <div className="form-group">
        <label className="form-label">Text</label>
        <textarea
          className="form-input"
          value={selectedNode?.data?.label || ''}
          onChange={handleTextChange}
          placeholder="Enter your message text here..."
          rows={4}
        />
      </div>
    </div>
  );
};

export default SettingsPanel;