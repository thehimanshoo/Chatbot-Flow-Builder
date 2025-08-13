# Chatbot Flow Builder

A comprehensive drag-and-drop chatbot flow builder application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Create, edit, and manage chatbot conversation flows with an intuitive visual interface.

![Chatbot Flow Builder](https://img.shields.io/badge/MERN-Stack-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green.svg)

## 🚀 Features

### ✨ Core Functionality
- **Drag & Drop Interface**: Intuitive node-based flow builder
- **Text Message Nodes**: Create and customize text message nodes
- **Visual Connections**: Connect nodes with drag-and-drop edges
- **Real-time Editing**: Edit node content in real-time through settings panel
- **Flow Validation**: Automatic validation before saving flows
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### 🔧 Technical Features
- **Source Handle Validation**: Each source can have only one outgoing connection
- **Multiple Target Support**: Target handles can accept multiple connections
- **Node Selection**: Click nodes to open settings panel
- **Auto-save Validation**: Prevents saving invalid flow configurations
- **Extensible Architecture**: Easy to add new node types

### 🎨 UI/UX Features
- **Modern Interface**: Clean, professional design
- **Visual Feedback**: Hover effects and selection states
- **Connection Arrows**: Clear visual direction indicators
- **Handle Labels**: Contextual labels for source and target handles
- **Error Messaging**: User-friendly error and success notifications

## 🏗️ Project Structure

```
chatbot-flow-builder/
├── backend/                    # Node.js backend server
│   ├── models/
│   │   └── Flow.js            # MongoDB flow schema
│   ├── routes/
│   │   └── flows.js           # API routes for flow operations
│   ├── server.js              # Express server setup
│   ├── package.json           # Backend dependencies
│   └── .env                   # Environment variables
├── frontend/                  # React.js frontend
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── FlowBuilder.js    # Main flow builder component
│   │   │   ├── TextNode.js       # Text message node component
│   │   │   ├── NodesPanel.js     # Draggable nodes panel
│   │   │   └── SettingsPanel.js  # Node editing panel
│   │   ├── App.js             # Main App component
│   │   ├── App.css            # Global styles
│   │   └── index.js           # React entry point
│   └── package.json           # Frontend dependencies
└── README.md                  # Project documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager
- Git (optional)

### 1. Clone or Download the Project

#### Option A: Download
1. Download the project files
2. Extract to your desired location

#### Option B: Clone (if using Git)
```bash
git clone <your-repository-url>
cd chatbot-flow-builder
```

### 2. Create Project Structure (Ubuntu/Linux)

If you're starting from scratch, create the folder structure:

```bash
# Create main project directory
mkdir chatbot-flow-builder && cd chatbot-flow-builder

# Create all directories
mkdir -p backend/{models,routes} frontend/{public,src/components}

# Create all files
touch backend/{package.json,server.js,.env} backend/models/Flow.js backend/routes/flows.js
touch frontend/package.json frontend/public/index.html frontend/src/{index.js,App.js,App.css}
touch frontend/src/components/{FlowBuilder.js,NodesPanel.js,SettingsPanel.js,TextNode.js}
touch README.md

echo "Project structure created successfully!"
```

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install express mongoose cors dotenv nodemon

# Create environment file
echo "MONGODB_URI=mongodb://localhost:27017/chatbot-flow-builder
PORT=5000" > .env
```

### 4. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install react react-dom react-flow-renderer axios react-scripts

# Install additional dependencies for development
npm install @testing-library/jest-dom @testing-library/react @testing-library/user-event
```

### 5. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service:
   ```bash
   # Ubuntu/Debian
   sudo systemctl start mongod
   
   # macOS (with Homebrew)
   brew services start mongodb-community
   
   # Windows
   net start MongoDB
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env` file

## 🚀 Running the Application

### Development Mode

#### Start Backend Server
```bash
# From project root
cd backend
npm run dev
# or
npm start
```
Backend will run on: `http://localhost:5000`

#### Start Frontend Server
```bash
# Open new terminal, from project root
cd frontend
npm start
```
Frontend will run on: `http://localhost:3000`

### Production Mode

#### Build Frontend
```bash
cd frontend
npm run build
```

#### Serve Production Build
```bash
# Install serve globally
npm install -g serve

# Serve the built files
serve -s build -l 3000
```

## 📖 Usage Guide

### Creating Your First Flow

1. **Start the Application**
   - Access `http://localhost:3000` in your browser

2. **Add Nodes**
   - Drag the "Message" node from the right panel onto the canvas
   - Drop it anywhere on the flow builder area
   - Repeat to add multiple nodes

3. **Connect Nodes**
   - Click and drag from a source handle (right side of node)
   - Drop onto a target handle (left side of another node)
   - Each source can connect to only one target
   - Each target can receive multiple connections

4. **Edit Node Content**
   - Click on any node to open the settings panel
   - Edit the text content in real-time
   - Use the back arrow to return to the nodes panel

5. **Save Your Flow**
   - Click "Save Changes" button
   - System validates the flow before saving
   - Success/error messages appear at the top

### Flow Validation Rules

- ✅ **Valid Flow**: All nodes properly connected
- ❌ **Invalid Flow**: More than one node with empty target handles
- ⚠️ **Warning**: Each source handle can have only one outgoing connection

## 🔧 Development

### Adding New Node Types

The architecture is designed for easy extension:

1. **Create New Node Component**
   ```javascript
   // src/components/CustomNode.js
   import React, { memo } from 'react';
   import { Handle, Position } from 'react-flow-renderer';

   const CustomNode = memo(({ data, selected }) => {
     return (
       <div className={`custom-node ${selected ? 'selected' : ''}`}>
         <Handle type="target" position={Position.Left} />
         {/* Your custom content */}
         <Handle type="source" position={Position.Right} />
       </div>
     );
   });
   
   export default CustomNode;
   ```

2. **Register Node Type**
   ```javascript
   // In FlowBuilder.js
   import CustomNode from './CustomNode';
   
   const nodeTypes = {
     textNode: TextNode,
     customNode: CustomNode, // Add your new node type
   };
   ```

3. **Add to Nodes Panel**
   ```javascript
   // In NodesPanel.js
   <div
     className="node-item"
     onDragStart={(event) => onDragStart(event, 'customNode')}
     draggable
   >
     <div className="node-icon">🎯</div>
     <span className="node-label">Custom Node</span>
   </div>
   ```

### Customizing Styles

All styles are in `src/App.css`. Key classes:
- `.text-node` - Node container styling
- `.node-header` - Node header appearance
- `.custom-handle` - Handle appearance
- `.react-flow__edge-path` - Edge styling

## 📁 File Structure Explained

### Backend Files
- **`server.js`** - Express server setup and middleware
- **`models/Flow.js`** - Mongoose schema for flow data
- **`routes/flows.js`** - REST API endpoints for CRUD operations
- **`.env`** - Environment variables (MongoDB URI, port)

### Frontend Files
- **`FlowBuilder.js`** - Main component with React Flow integration
- **`TextNode.js`** - Custom text message node component
- **`NodesPanel.js`** - Draggable nodes sidebar
- **`SettingsPanel.js`** - Node editing interface
- **`App.css`** - Complete styling for the application

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flows` | Get all flows |
| GET | `/api/flows/:id` | Get specific flow |
| POST | `/api/flows` | Create new flow |
| PUT | `/api/flows/:id` | Update existing flow |
| DELETE | `/api/flows/:id` | Delete flow |

## 🔍 Troubleshooting

### Common Issues

#### Frontend won't start
```bash
# Clear npm cache
npm cache clean --force
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

#### Backend connection issues
- Check MongoDB is running: `mongosh` or `mongo`
- Verify `.env` file exists with correct MongoDB URI
- Check port 5000 is not in use: `lsof -i :5000`

#### Nodes not connecting
- Ensure you're dragging from source (right) to target (left)
- Check if source already has a connection (only one allowed)
- Verify handles are properly positioned

#### Styles not applying
- Clear browser cache (Ctrl+Shift+R)
- Check `App.css` is properly imported
- Verify CSS classes match component class names

### Browser Console Errors

#### "React Flow Renderer" errors
```bash
# Reinstall react-flow-renderer
cd frontend
npm uninstall react-flow-renderer
npm install react-flow-renderer@10.3.17
```

#### MongoDB connection errors
- Check MongoDB service is running
- Verify network connection for Atlas
- Check firewall settings

## 📈 Performance Tips

- **Large Flows**: Use React Flow's viewport optimization for 50+ nodes
- **Memory Usage**: Clear unused edges when deleting nodes
- **Rendering**: Use `memo` for custom node components (already implemented)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **React Flow** - For the excellent flow builder library
- **MongoDB** - For flexible document storage
- **Express.js** - For the robust backend framework
- **React.js** - For the powerful frontend framework

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure all dependencies are properly installed
4. Verify MongoDB connection is working

## 🔄 Version History

- **v1.0.0** - Initial release with core functionality
  - Drag and drop node creation
  - Visual edge connections
  - Real-time text editing
  - Flow validation and saving
  - MERN stack integration

---

**Happy Flow Building! 🚀**

Made with ❤️ using MERN Stack by Rajpoot Himanshu!