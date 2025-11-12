<<<<<<< HEAD
# Dynamic Diagram Flow

This is a React application that lets you create and edit interactive flow diagrams (like process flows, mind maps, or network diagrams) using the React Flow library. It's built with modern React (version 19) and uses Vite for fast development.

## What This App Does

Imagine you have a bunch of boxes (called "nodes") connected by arrows (called "edges") to show how things flow or relate. This app lets you:

- **Start with a diagram**: It loads a sample diagram from a JSON file when you open it.
- **Add new boxes and arrows**: Click buttons in the sidebar to add nodes and edges.
- **Edit things**: Change labels, positions, or connections using forms in the sidebar.
- **Delete stuff**: Double-click a node to remove it (with confirmation).
- **Save and load**: Export your diagram as JSON, or import one to replace the current diagram.
- **Drag and zoom**: Use your mouse to move nodes around and zoom in/out.

## How It Works (In Simple Terms)

The app is split into parts:

- **App.jsx**: The main file that sets everything up and renders the diagram.
- **FlowContext.jsx**: Like a shared storage box where all the nodes and edges are kept. Any part of the app can read or change them.
- **Sidebar.jsx**: The control panel on the left with buttons and forms for editing.
- **NodeForm.jsx** and **EdgeForm.jsx**: Pop-up forms to edit individual nodes or edges.
- **metadata.json**: A sample file with starting data (nodes and edges).

When you run the app, it loads the sample data, shows the diagram, and lets you interact with it. All changes are saved in the app's memory until you export or refresh the page.

## Getting Started

1. Make sure you have Node.js installed.
2. Open a terminal in this folder.
3. Run `npm install` to get the needed libraries.
4. Run `npm run dev` to start the app.
5. Open your browser to http://localhost:5173 to see it.

## Tech Stuff

- **React**: For building the user interface.
- **React Flow (@xyflow/react)**: The library that handles the diagram drawing and interactions.
- **Vite**: For quick development and building.
- **Context API**: For sharing data between components without passing props everywhere.

This is a beginner-friendly project to learn React, state management, and interactive libraries. Have fun building diagrams!
=======
# dynamic-diagram-flow
Dynamic Diagram Flow — React + React Flow app that renders editable diagrams from JSON metadata (add/edit/delete nodes &amp; edges, import/export).
>>>>>>> 4c606c71788324b463f0f77174a7cf8b29903274
