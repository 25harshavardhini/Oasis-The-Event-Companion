# ⚡ Oasis Event Companion

> **"Move smarter. Wait less. Manage live."**

Oasis Event Companion is a premium, AI-enabled venue intelligence platform designed to eliminate crowd friction at large-scale physical events. By combining real-time crowd sensing, predictive queue intelligence, and grounded AI assistance, Oasis helps attendees navigate stadiums, arenas, and festivals with zero stress.

## 🚀 Live Demo

- **Main Dashboard (Frontend):** [https://oasis-event-companion-840808327754.asia-south1.run.app](https://oasis-event-companion-840808327754.asia-south1.run.app)
- **API Endpoint (Backend):** [https://oasis-backend-840808327754.asia-south1.run.app](https://oasis-backend-840808327754.asia-south1.run.app)

---

## ✨ Key Features

### 🗺️ Live Navigation Engine
Stateful journey tracking with real-time ETA and distance simulation. Attendees receive a persistent, premium navigation header that guides them to their destination with automatic arrival detection.

### 🤖 AI-Powered Venue Concierge
A Retrieval-Augmented Generation (RAG) assistant powered by **Groq (Llama-3.3-70b)**. The concierge provides ultra-fast, grounded answers about facility locations, gate statuses, and travel times, ensuring no "hallucinations" interfere with safely.

### 📊 Infrastructure Intelligence
Normalizes raw crowd sensing data into actionable insights:
- **Gate Recommendations**: Automatically suggests the fastest entry point based on live throughput.
- **Queue Comparison**: Side-by-side wait times for food courts and restroom zones.
- **Oasis Earth Palette**: A scientific color-coding system (Sage, Amber, Terracotta) for at-a-glance crowd safety monitoring.

---

## 🛠️ Technology Stack

### **Frontend**
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS & Framer Motion (Premium micro-animations)
- **State Management**: TanStack React Query (Automatic caching & refetching)
- **Feedback**: Sonner (Non-blocking toast notifications)
- **Icons**: Lucide React (Modern, consistent iconography)

### **Backend**
- **Engine**: Fastify (Node.js/TypeScript) for high-performance API delivery
- **ORM**: Prisma (Type-safe database interactions)
- **Database**: Neon PostgreSQL (Serverless infrastructure)
- **AI Interface**: Groq SDK for near-instant inference

### **Infrastructure**
- **Containerization**: Docker (Multi-stage production builds)
- **Cloud**: Google Cloud Run (Autoscaling serverless execution)
- **Deployment**: Integrated CI/CD via Google Cloud SDK

---

## 🚀 Quick Start

### Frontend Configuration
Create a `.env.local` in the `Oasis-Event-Companion` directory:
```env
NEXT_PUBLIC_API_URL=https://your-backend-service-url
```

### Backend Configuration
Create a `.env` in the `Oasis-Backend` directory:
```env
DATABASE_URL="postgresql://user:pass@ep-host.aws.neon.tech/neondb?sslmode=require"
MOONSHOT_API_KEY="gsk_..." # Your Groq-compatible API Key
```

### Local Development
```bash
# Start Backend
cd Oasis-Backend && npm run dev

# Start Frontend
cd Oasis-Event-Companion && npm run dev
```

---

## 🛡️ Design Philosophy
Oasis uses the **Earth Aesthetic**—a design system tailored for high-stress, high-density environments. We avoid generic "app red/blue" and instead use curated, harmonious tones that ensure legibility and calm even during event surges.

---

**Developed for the Advanced Agentic Coding Era.**  
*Oasis: Infrastructure Intelligence for Everyone.*
