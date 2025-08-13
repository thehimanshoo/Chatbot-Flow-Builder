import React, { memo } from 'react';
import { Handle, Position } from 'react-flow-renderer';

const TextNode = memo(({ data, selected }) => {
  return (
    <div className={`text-node ${selected ? 'selected' : ''}`}>
      {/* Target Handle - Left side with visible styling */}
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        className="custom-handle target-handle"
      />

      {/* Node Header */}
      <div className="node-header">
        <div className="node-icon-small">💬</div>
        <span>Send Message</span>
        <span className="node-icon-small-whatsapp">
          <svg width="10" height="10" viewBox="0 0 16 16" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="WhatsApp">
            <circle cx="8" cy="8" r="8" fill="#25D366" />
            <path fill="#fff" d="M11.609 9.587c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
          </svg>
        </span>
      </div>

      {/* Node Content */}
      <div className={`node-content ${!data.label || data.label.trim() === '' ? 'empty' : ''}`}>
        {data.label && data.label.trim() !== '' ? data.label : 'Enter your message...'}
      </div>

      {/* Source Handle - Right side with visible styling */}
      <Handle
        type="source"
        position={Position.Right}
        id="source-right"
        className="custom-handle source-handle"
      />

      {/* Handle Labels */}
      <div className="handle-labels">
        {/* <span className="target-label">Target Handle</span> */}
        {/* <span className="source-label">Source Handle</span> */}
      </div>
    </div>
  );
});

TextNode.displayName = 'TextNode';

export default TextNode;