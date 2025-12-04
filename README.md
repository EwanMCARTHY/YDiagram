# Electrical Diagram Builder

A drag-and-drop web application for creating electrical circuits and diagrams. Built with React, TypeScript, and React Flow.

## Features
- **Drag and Drop**: Select components from the sidebar and place them on the canvas.
- **Custom Components**: Includes Resistors, Capacitors, Inductors, Batteries, Switches, Lamps, and Ground.
- **Connections**: Draw wires between component pins.
- **Export**: Save your diagram as a PNG image.

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment on Netlify

This project is ready for Netlify.

1. **Connect to Netlify**:
   - Log in to Netlify and "Add new site" -> "Import an existing project".
   - Select your GitHub repository.

2. **Build Settings**:
   - **Base directory**: (leave empty or `.`)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

3. **Deploy**: Click "Deploy site".

Netlify will automatically detect the Vite settings and deploy the application.
