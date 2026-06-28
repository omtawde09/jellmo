# Jellmo

> **An Interactive AI World Model Interface for Multimodal Understanding**

Jellmo is a modern AI-powered interface designed to demonstrate how large multimodal models perceive, interpret, and reason about different forms of information. Rather than functioning as a conventional chatbot, Jellmo presents AI as a visual world model capable of understanding text, images, and contextual relationships through an immersive and interactive experience.

Built with React, Vite, and Google's Gemini API, the application combines conversational AI, multimodal analysis, and modern motion-driven UI into a single seamless experience.

---

# Overview

Jellmo explores the concept of AI as a **World Model**—an intelligent system capable of forming internal representations of the world instead of simply generating text.

The application provides:

- Interactive landing experience
- AI-powered chat interface
- Image understanding
- Context-aware responses
- Visual demonstrations of AI concepts
- Modern animated user experience

The project emphasizes explainability, visualization, and user interaction rather than serving as a traditional messaging application.

---

# Features

## AI Chat Interface

Jellmo offers a conversational interface powered by Google's Gemini model.

Users can:

- Ask natural language questions
- Explore conceptual topics
- Receive AI-generated responses
- Continue contextual conversations

---

## Multimodal Understanding

The application supports image-aware conversations by allowing users to analyze visual inputs.

Supported capabilities include:

- Image understanding
- Visual object recognition
- Context interpretation
- Natural language explanations

Images are converted into Base64 format before being processed by the Gemini model.

---

## Interactive Sample Demonstrations

The application includes predefined demonstrations showcasing multimodal reasoning.

Example scenarios include:

- Object recognition
- Scene understanding
- Everyday item analysis
- Context-aware visual interpretation

These demonstrations help users quickly understand the capabilities of the AI system.

---

## Dynamic Analysis Metrics

Jellmo generates simulated latent-space metrics that visualize how a world model internally processes information.

Displayed metrics include:

- Latent Mean
- Latent Standard Deviation
- Dimension Variance
- Masked Reconstruction Error
- Unmasked Error
- Error Ratio
- Quadrant Errors
- Stability Score

These values are presented as conceptual representations of internal model behaviour rather than production inference statistics.

---

## Interactive Landing Experience

Instead of a static homepage, Jellmo introduces the project through a carefully designed storytelling experience featuring:

- Animated hero section
- Concept explanation
- AI comparison visuals
- Pipeline visualization
- Interactive demonstrations
- Smooth transitions

---

## Splash Screen Animation

The application opens with an animated splash experience using gooey text morphing effects before transitioning into the main interface.

---

## Modern Motion Design

The interface leverages smooth animations to improve usability and visual appeal.

Animations include:

- Page transitions
- Element reveals
- Hover interactions
- Motion-driven UI components
- Animated text effects

---

## Responsive Design

The application is designed to work across:

- Desktop
- Laptop
- Tablet
- Mobile devices

---

# AI Capabilities

Jellmo integrates Google's Gemini model to provide multimodal intelligence.

Current capabilities include:

### Conversational AI

- Question answering
- Context retention
- Natural language generation

---

### Image Analysis

Users can upload or provide visual content for:

- Object recognition
- Scene understanding
- Contextual interpretation
- Descriptive analysis

---

### Contextual Reasoning

Instead of producing isolated responses, the AI attempts to generate outputs based on both textual and visual context.

---

# User Experience Flow

```
Landing Page
      │
      ▼
Animated Introduction
      │
      ▼
Concept Exploration
      │
      ▼
Interactive Demonstrations
      │
      ▼
Launch AI Chat
      │
      ▼
Text or Image Input
      │
      ▼
Gemini Processing
      │
      ▼
AI Response + Visual Analysis
```

---

# Application Sections

## Landing Page

The landing page introduces the concept behind Jellmo through multiple interactive sections including:

- Hero Banner
- AI Concept Comparison
- Live Demonstration
- Pipeline Visualization
- Why It Matters
- Interactive Cards

---

## Chat Workspace

The dedicated chat environment provides:

- Conversation history
- AI responses
- Image analysis
- Interactive content display
- Upload functionality

---

## Analysis Panel

The chat interface can display additional contextual information including:

- Generated metrics
- Image previews
- Structured outputs
- AI explanations

---

# Core Components

The application is organized into modular UI components including:

- Hero
- Live Demo
- Concept Comparison
- Why It Matters
- Chat Input
- Shader Background
- Shader Lines
- Gooey Text Morphing
- Text Shimmer
- Display Cards
- Navigation
- Footer

This modular architecture improves scalability and maintainability.

---

# Technology Stack

### Frontend

- React 19
- Vite
- JavaScript
- TypeScript (utility components)

---

### UI & Animation

- Tailwind CSS
- Framer Motion
- Lucide React
- Radix UI

---

### AI

- Google Gemini API
- Gemini 2.5 Flash Model

---

### Development Tools

- ESLint
- PostCSS

---

# Project Structure

```
src/
│
├── components/
│   ├── layout/
│   │     ├── Navbar
│   │     └── Footer
│   │
│   ├── ui/
│   │     ├── Hero
│   │     ├── LiveDemo
│   │     ├── ConceptComparison
│   │     ├── WhyItMatters
│   │     ├── ChatInput
│   │     ├── ShaderBackground
│   │     ├── ShaderLines
│   │     ├── GooeyTextMorphing
│   │     ├── TextShimmer
│   │     └── DisplayCards
│   │
│   └── demo/
│
├── pages/
│     ├── LandingPage
│     └── ChatPage
│
├── hooks/
│
├── lib/
│     ├── Gemini Integration
│     └── Utility Functions
│
└── assets/
```

---

# Design Philosophy

Jellmo is built around three guiding principles:

### Human-Centered AI

The interface focuses on making AI interactions intuitive, transparent, and approachable.

### Visual Intelligence

Complex AI concepts are communicated using motion, graphics, and interactive demonstrations rather than lengthy explanations.

### Modular Architecture

Every major section is encapsulated into reusable components, making future expansion straightforward.

---

# Highlights

- Modern animated landing page
- Multimodal AI interactions
- Gemini-powered conversations
- Image understanding
- Interactive demonstrations
- Responsive design
- Glassmorphism-inspired interface
- Smooth page transitions
- Modular React architecture
- Clean component separation

---

# Future Enhancements

Potential improvements include:

- Conversation persistence
- Streaming AI responses
- Voice interaction
- Document analysis
- PDF understanding
- Video reasoning
- Multiple AI model support
- Conversation history
- Authentication
- Cloud synchronization
- Dark mode
- Real-time collaborative sessions

---

# Vision

Jellmo demonstrates how future AI interfaces can move beyond simple text generation by combining language, visual understanding, contextual reasoning, and immersive interaction into a unified experience.

Rather than acting solely as a chatbot, Jellmo serves as an interactive window into the capabilities of modern multimodal world models.

---

# Author

**Om Tawde**

---

# License

This project is intended for educational, research, and demonstration purposes unless otherwise specified by the repository owner.
