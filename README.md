# 🌿 Invasiv'Tracker - Frontend

<div align="center">
  
  [![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?style=flat&logo=leaflet&logoColor=white)](https://leafletjs.com/)
  
  **Mobile-first React application for invasive plant detection**
  
  [Main Repository](https://github.com/yourusername/invasiv-plant-tracker) • [Backend API](https://github.com/amenferjaoui/invasiv-plant-tracker)
  
</div>

---

## 📋 Overview

Frontend application for **Invasiv'Tracker** - an AI-powered system for detecting and tracking invasive plant species. Built with React, TypeScript, and Leaflet for an optimal mobile experience.

---

## 🖼️ Screenshots

<div align="center">
  <img src="screens/capture_view.png" alt="Camera" width="250"/>
  <img src="screens/upload_view.png" alt="Upload" width="250"/>
  <img src="screens/mapping_view.png" alt="Map" width="250"/>
</div>

---

## 🚀 Quick Start

```bash
# Install dependencies
cd frontend
npm install

# Configure environment
echo "VITE_API_URL=http://localhost:3000" > .env

# Start development server
npm run dev
```

Application runs on `http://localhost:5173`

---

## 🏗️ Tech Stack

- **React 18.3** + **TypeScript 5.6** - UI framework
- **Vite 5.4** - Build tool
- **Leaflet 1.9** + **React Leaflet 4.2** - Interactive maps
- **Material-UI 6.1** - UI components
- **Styled Components 6.1** - Styling
- **Exifr 7.1** - EXIF data extraction

---

## 📁 Structure

```
frontend/src/
├── components/
│   ├── CameraCpture.tsx       # Camera interface
│   ├── UploadImage.tsx        # Image upload
│   ├── Map.tsx                # Leaflet map
│   ├── PlantMatchesView.tsx   # Results display
│   ├── PlantInfo.tsx          # Species details
│   ├── Legend.tsx             # Map legend
│   └── Navigation.tsx         # Bottom nav
├── logic/
│   └── process_img.ts         # Image processing
├── types/
│   └── fetchedInfosType.ts    # TypeScript types
└── App.tsx                    # Main component
```

---

## 🔌 API Endpoints

```typescript
POST /process-image          // Upload image for identification
POST /validate-match         // Validate and store result
GET  /invasiv-info          // Retrieve all identifications
```

---

## 📦 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview build
npm run lint     # Run ESLint
```

---

## 🤝 Contributing

See [main repository](https://github.com/yourusername/invasiv-plant-tracker) for contribution guidelines.

---

<div align="center">
  
**Part of Invasiv'Tracker - Saint-Étienne, France 🇫🇷**

</div>
