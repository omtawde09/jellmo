# Jellmo

<p align="center">
  <h3 align="center">Interactive Multimodal World Model Demonstration</h3>
  <p align="center">
    Exploring how modern AI perceives, reasons, and understands the world through interactive visual experiences.
  </p>
</p>

---

## Overview

Jellmo is an interactive AI-powered web application that demonstrates the concept of **World Models**—AI systems capable of building internal representations of the world rather than simply generating text responses.

Unlike conventional chatbot interfaces, Jellmo combines **multimodal AI**, **immersive storytelling**, **animated visualizations**, and **interactive demonstrations** to help users understand how modern AI models process information.

The project transforms complex concepts such as latent representations, embeddings, multimodal reasoning, and contextual understanding into an intuitive and engaging user experience.

Rather than being designed as a production chatbot, Jellmo serves as an educational showcase that bridges the gap between cutting-edge AI research and accessible user interfaces.

---

# Why Jellmo?

Large Language Models have dramatically changed how people interact with AI, but many users still perceive them as "black boxes."

Jellmo was created to answer questions such as:

- How does AI understand images?
- What is a World Model?
- What are latent representations?
- How can multimodal reasoning be visualized?
- Can AI concepts be explained interactively instead of through documentation?

The application answers these questions through visual storytelling, live demonstrations, and conversational AI.

---

# Key Features

## Interactive World Model Experience

Instead of presenting technical concepts through documentation, Jellmo guides users through an interactive journey explaining:

- World Models
- Multimodal AI
- Latent Space
- Embedding Representations
- Contextual Reasoning
- AI Perception

Each section gradually builds understanding before allowing users to interact with the AI.

---

## AI-Powered Chat

The application integrates Google's Gemini model to provide intelligent conversational capabilities.

Users can:

- Ask questions
- Continue contextual conversations
- Explore AI concepts
- Discuss uploaded images
- Receive multimodal explanations

---

## Multimodal Image Understanding

Jellmo supports image-aware conversations.

Users can upload images for AI analysis where the model can:

- Identify objects
- Understand scenes
- Explain visual relationships
- Answer questions about uploaded images
- Provide contextual descriptions

Images are converted into Base64 format before being processed by the Gemini API.

---

## Interactive Demonstrations

The project includes predefined demonstrations showcasing AI reasoning.

Examples include:

- Image understanding
- Scene interpretation
- Everyday object recognition
- Context-based reasoning

These examples help users immediately experience multimodal intelligence without needing to craft complex prompts.

---

## Animated Educational Experience

Instead of static content, Jellmo teaches AI concepts using motion-driven storytelling.

The landing experience includes:

- Hero animations
- Smooth section transitions
- Interactive concept cards
- Animated comparisons
- Visual pipeline demonstrations
- Dynamic UI effects

---

## World Model Visualization

One of Jellmo's unique features is the visualization of conceptual internal model states.

The interface displays educational metrics inspired by representation learning research, including:

- Latent Mean
- Latent Standard Deviation
- Dimension Variance
- Reconstruction Error
- Masked Error
- Stability Score
- Quadrant Error Distribution

> **Note:** These metrics are educational visualizations designed to explain AI concepts. They are generated within the application and are **not returned by the Gemini API**.

---

## Modern Responsive Interface

The application is optimized for:

- Desktop
- Laptop
- Tablet
- Mobile devices

Responsive layouts ensure a consistent experience across different screen sizes.

---

# User Journey

The application follows a storytelling-first design.

```
Landing Page
      │
      ▼
Introduction to World Models
      │
      ▼
Concept Comparison
      │
      ▼
Interactive Demonstrations
      │
      ▼
Pipeline Visualization
      │
      ▼
Launch AI Chat
      │
      ▼
Upload Image or Ask Question
      │
      ▼
Gemini Processing
      │
      ▼
AI Response + Educational Metrics
```

---

# Application Sections

## Hero

Introduces the project through an animated landing section and establishes the concept of World Models.

---

## Concept Comparison

Explains the differences between:

- Traditional Language Models
- Multimodal Models
- World Models

using interactive visual components.

---

## Live Demonstration

Provides an immediate hands-on experience of AI reasoning.

---

## Pipeline Visualization

Illustrates how user input flows through different conceptual stages before generating an AI response.

---

## Why It Matters

Connects modern AI research with real-world applications.

Examples include:

- Robotics
- Autonomous Systems
- AI Assistants
- Scientific Research
- Computer Vision

---

## Chat Workspace

The interactive workspace allows users to:

- Send prompts
- Upload images
- Continue conversations
- Receive contextual AI responses

---

# Core Features

- Conversational AI
- Multimodal Image Analysis
- Interactive World Model Demonstrations
- Educational AI Visualizations
- Responsive Design
- Smooth Animations
- Component-Based Architecture
- Modern UI
- Interactive Storytelling
- Gemini Integration

---

# Architecture

```
                Jellmo

          Landing Experience
                  │
                  ▼
      Educational Storytelling Layer
                  │
     ┌────────────┼────────────┐
     ▼            ▼            ▼

 Hero      Concept Demo    Live Preview

                  │
                  ▼

       Interactive Chat Interface

                  │

        Google Gemini 2.5 Flash

                  │
                  ▼

     AI Response + Visual Metrics
```

---

# Technical Implementation

## Frontend

- React 19
- Vite
- JavaScript
- TypeScript Utilities

---

## Styling

- Tailwind CSS
- Responsive Design
- Utility-first Architecture

---

## Animation

- Framer Motion
- Gooey Text Morphing
- Shader Background Effects
- Animated Cards
- Smooth Page Transitions

---

## AI

- Google Gemini API
- Gemini 2.5 Flash
- Multimodal Prompting
- Image Processing

---

## Development

- ESLint
- PostCSS

---

# Component Architecture

The application follows a modular component structure.

```
src/

├── components/
│
├── ui/
│   ├── Hero
│   ├── LiveDemo
│   ├── ChatInput
│   ├── ConceptComparison
│   ├── WhyItMatters
│   ├── DisplayCards
│   ├── ShaderBackground
│   ├── ShaderLines
│   ├── GooeyTextMorphing
│   └── TextShimmer
│
├── pages/
│   ├── LandingPage
│   └── ChatPage
│
├── hooks/
│
├── lib/
│   └── Gemini Integration
│
├── assets/
│
└── utils/
```

---

# Engineering Decisions

Jellmo intentionally prioritizes simplicity and educational value over backend complexity.

Key architectural decisions include:

- Client-side AI interaction
- Modular React component architecture
- Reusable animation system
- Lightweight state management with React Hooks
- Environment-based API configuration
- Educational visualization instead of production analytics

This keeps the application easy to understand while showcasing modern frontend engineering practices.

---

# Technical Highlights

- Modern React 19 Architecture
- Vite Development Environment
- Gemini 2.5 Flash Integration
- Image Upload & Analysis
- Multimodal Prompting
- Component-Driven Design
- Motion-Based User Experience
- Responsive Layout
- Tailwind CSS Styling
- Reusable Animation Components
- Interactive Educational Visualizations

---

# Design Philosophy

Jellmo follows three guiding principles.

## 1. Human-Centered AI

Complex AI concepts should be understandable by everyone.

---

## 2. Learning Through Interaction

Instead of reading documentation, users explore concepts by interacting with them.

---

## 3. Visual Intelligence

Animations and visual storytelling help communicate abstract machine learning concepts more effectively than static text.

---

# Project Goals

The primary objective of Jellmo is to make advanced AI concepts approachable through interactive experiences.

The project focuses on:

- Explaining World Models
- Demonstrating Multimodal AI
- Visualizing AI Reasoning
- Encouraging Exploration
- Bridging Research and User Experience

---

# Future Enhancements

Potential improvements include:

- Conversation History
- User Authentication
- Persistent Sessions
- Voice Conversations
- Document Analysis
- PDF Understanding
- Video Reasoning
- Audio Processing
- Multiple AI Model Support
- Cloud Synchronization
- Streaming Responses
- Dark Mode
- AI Memory
- Real-Time Collaboration

---

# Technologies Used

| Category | Technologies |
|----------|--------------|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| UI Components | Radix UI |
| AI | Google Gemini 2.5 Flash |
| Language | JavaScript, TypeScript |
| Tooling | ESLint, PostCSS |

---

# Vision

Jellmo explores how future AI interfaces can evolve beyond traditional chat experiences.

Rather than presenting AI as a simple question-answering system, the project introduces the concept of **World Models**—AI systems capable of building internal representations of their environment through multimodal understanding.

By combining immersive storytelling, interactive visualizations, and conversational AI, Jellmo transforms complex machine learning concepts into an engaging experience for developers, students, researchers, and AI enthusiasts.

---

# Acknowledgements

This project builds upon modern advancements in multimodal artificial intelligence and interactive user interface design.

Special thanks to the open-source community and the teams behind:

- React
- Vite
- Tailwind CSS
- Framer Motion
- Google Gemini API
- Lucide Icons
- Radix UI

---

# Author

**Om Tawde**

---

# License

This project is intended for educational, research, and demonstration purposes unless otherwise specified by the repository owner.
