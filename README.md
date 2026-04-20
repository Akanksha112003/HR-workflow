# HR Workflow Designer Prototype

A mini HR Workflow Designer built with React, TypeScript, and React Flow.  
This prototype allows an HR admin to visually create, edit, validate, and test workflows such as onboarding, leave approval, and document verification.

## Features Implemented

- Drag-and-drop workflow canvas
- Node connection using React Flow edges
- Select node to edit in right-side configuration panel
- Delete selected nodes and edges using keyboard
- Node types:
  - Start Node
  - Task Node
  - Approval Node
  - Automated Step Node
  - End Node
- Dynamic node forms
- Automated node action dropdown powered by mock API
- Workflow validation:
  - Start node required
  - End node required
  - At least one connection required
  - Start node cannot have incoming connections
  - Cycle detection
- Workflow simulation with step-by-step execution logs
- Export workflow as JSON

## Tech Stack

- React
- TypeScript
- Vite
- React Flow

## Folder Structure

```text
src/
  App.tsx
  Sidebar.tsx
  WorkflowNode.tsx
  NodeForm.tsx
  mockApi.ts
  SimulationPanel.tsx
  ExportButton.tsx 
  How to Run
1.Install dependencies
npm install
2.Start development server
npm run dev
3.Open the local URL shown in terminal (usually http://localhost:5173)

Architecture / Design Decisions
1.React Flow is used as the canvas engine for node positioning, connections, and interactions.
2.Right-side NodeForm panel is used for node configuration to keep editing separate from the canvas.
3.Mock API layer (mockApi.ts) simulates backend endpoints for automated actions and workflow simulation.
4.SimulationPanel acts as a lightweight sandbox for testing workflow execution.
5.WorkflowNode provides a reusable custom node renderer for all node types.
6.State is managed in the main app using React hooks for simplicity and speed of delivery.

Validation Rules Implemented
1.Workflow must contain a Start node
2.Workflow must contain an End node
3.Workflow must contain at least one edge
4.Start node cannot have incoming edges
5.Circular workflows are blocked

Assumptions
1.This is a front-end prototype only; no backend persistence is included.
2.Metadata and custom fields are implemented as a simplified single key-value pair input.
3.Automated actions are driven from a local mock API rather than a real backend.
4.Simulation is mock-based and intended to demonstrate flow reasoning, not actual workflow execution.

What I Completed
1.Functional workflow builder UI
2.Dynamic forms for all required node types
3.Mock API integration
4.Sandbox-style workflow simulation
5.Export JSON support
6.Basic workflow validation
7.Delete node/edge support

What I Would Add With More Time
1.Multiple metadata/custom key-value entries
2.Import workflow JSON
3.Stronger graph validation
4.Visual error indicators on invalid nodes
5.Mini-map and zoom enhancements
6.Undo/redo support
7.Auto-layout
8.Better styling and design polish

Notes

This project was built with a focus on architectural clarity, modularity, and working functionality over pixel-perfect styling, in line with the assignment requirements.
