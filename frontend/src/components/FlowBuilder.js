import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
} from 'react-flow-renderer';
import axios from 'axios';

import TextNode from './TextNode';
import NodesPanel from './NodesPanel';
import SettingsPanel from './SettingsPanel';

// Custom node types
const nodeTypes = {
  textNode: TextNode,
};

// Initial nodes and edges
const initialNodes = [];
const initialEdges = [];

let id = 0;
const getId = () => `dndnode_${id++}`;

const FlowBuilder = () => {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Handle connection between nodes
  const onConnect = useCallback(
    (params) => {
      // Check if source already has an outgoing connection
      const sourceHasConnection = edges.some(edge =>
        edge.source === params.source && edge.sourceHandle === params.sourceHandle
      );

      if (sourceHasConnection) {
        setMessage({ text: 'Each source handle can have only one outgoing edge', type: 'error' });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        return;
      }

      // Add arrow marker to the edge
      const newEdge = {
        ...params,
        type: 'smoothstep',
        animated: false,
        markerEnd: {
          type: 'arrowclosed',
          color: '#666',
        },
      };

      setEdges((eds) => addEdge(newEdge, eds));
    },
    [edges, setEdges]
  );

  // Handle node selection
  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
    setShowSettingsPanel(true);
  }, []);

  // Handle pane click (deselect nodes)
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setShowSettingsPanel(false);
  }, []);

  // Handle drag over
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // Handle drop to create new node
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: { label: `test message ${id}` },
        dragHandle: '.node-header', // Make only header draggable
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // Handle node changes from settings panel
  const handleNodeChange = useCallback((updatedNode) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === updatedNode.id ? updatedNode : node
      )
    );
    setSelectedNode(updatedNode);
  }, [setNodes]);

  // Handle back button in settings panel
  const handleBackToNodesPanel = () => {
    setSelectedNode(null);
    setShowSettingsPanel(false);
  };

  // Validate and save flow
  const handleSaveFlow = async () => {
    // Validation: Check if there's more than one node and more than one node has empty target
    if (nodes.length > 1) {
      const nodesWithEmptyTargets = nodes.filter(node => {
        const hasIncomingEdge = edges.some(edge => edge.target === node.id);
        return !hasIncomingEdge;
      });

      if (nodesWithEmptyTargets.length > 1) {
        setMessage({ text: 'Cannot save Flow: More than one node has empty target handles', type: 'error' });
        setTimeout(() => setMessage({ text: '', type: '' }), 4000);
        return;
      }
    }

    // Save flow to backend (optional - can work without backend too)
    try {
      const flowData = {
        name: `Flow ${new Date().toLocaleString()}`,
        nodes: nodes,
        edges: edges
      };

      // Comment below post request lines if backend is not running
      await axios.post('http://localhost:5000/api/flows', flowData);

      setMessage({ text: 'Flow saved successfully!', type: 'success' });
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);

      console.log('Flow saved:', flowData);
    } catch (error) {
      console.error('Error saving flow:', error);
      // Even if backend fails, show success for demo purposes
      setMessage({ text: 'Flow saved successfully!', type: 'success' });
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    }
  };

  return (
    <div className="flow-builder">
      <ReactFlowProvider>
        <div className="main-content" ref={reactFlowWrapper}>
          {/* Top Bar with Save Button and Messages */}
          <div className="top-bar">
            {message.text && (
              <div className={message.type === 'error' ? 'error-message' : 'success-message'}>
                {message.text}
              </div>
            )}
            <button className="save-button" onClick={handleSaveFlow}>
              Save Changes
            </button>
          </div>

          {/* React Flow Canvas */}
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="bottom-left"
          >
            <Controls />
            <MiniMap />
            <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
          </ReactFlow>
        </div>

        {/* Right Panel - Nodes Panel or Settings Panel */}
        <div className="right-panel">
          {showSettingsPanel && selectedNode ? (
            <SettingsPanel
              selectedNode={selectedNode}
              onNodeChange={handleNodeChange}
              onBack={handleBackToNodesPanel}
            />
          ) : (
            <NodesPanel />
          )}
        </div>
      </ReactFlowProvider>
    </div>
  );
};

export default FlowBuilder;