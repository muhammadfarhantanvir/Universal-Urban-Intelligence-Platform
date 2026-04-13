# Universal Urban Intelligence Platform (UUIP)

Enterprise-grade Digital Twin ecosystem for high-scale city management. Built to address the **Digitaler Zwilling** requirements of modern German municipalities, focusing on data sovereignty, low-latency spatial analysis, and high-reliability infrastructure.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js Frontend                      │
│         Mapbox 3D · Apollo Client · WebSockets           │
└───────────────────────┬─────────────────────────────────┘
                        │ GraphQL
┌───────────────────────▼─────────────────────────────────┐
│              NestJS Gateway (Orchestrator)               │
│       GraphQL API · BullMQ · Redis · Passport.js         │
└───────────────────────┬─────────────────────────────────┘
                        │ gRPC (Protobuf)
┌───────────────────────▼─────────────────────────────────┐
│           FastAPI Spatial & Semantic Engine              │
│         PostGIS · LlamaIndex · pgvector · gRPC           │
└───────────────────────┬─────────────────────────────────┘
                        │
┌───────────────────────▼─────────────────────────────────┐
│                   Data Layer                             │
│        PostgreSQL+PostGIS · pgvector · MinIO             │
└─────────────────────────────────────────────────────────┘
```

---

## ✨ Features

### 1. Unified Urban Dashboard (Frontend)

| Feature | Description |
|---------|-------------|
| 3D Spatial Visualization | Mapbox GL JS renders 3D buildings and terrain models from PostGIS in real-time |
| Contextual Side-Panel | Fetches building metadata (ownership, energy class, history) via GraphQL on selection |
| Real-time Sensor Overlays | Live air quality, traffic, and noise layers via WebSocket subscriptions |
| Interactive Planning Tool | Upload GLTF/OBJ models and place them in the city to preview visual impact |

### 2. Urban Intelligence Gateway (Backend — NestJS)

| Feature | Description |
|---------|-------------|
| GraphQL API Mesh | Single entry point orchestrating PostgreSQL and gRPC ai-service data |
| Contract-First gRPC | Typed client using `.proto` definitions for sub-millisecond inter-service calls |
| Async Processing Pipeline | BullMQ handles large file uploads (500MB+ GeoJSON) with real-time progress via Redis |
| Multi-tenant Auth & RBAC | Passport.js with roles: Admin, City Official, Citizen — GDPR-compliant data access |

### 3. Spatial & Semantic Engine (AI-Service — FastAPI)

| Feature | Description |
|---------|-------------|
| RAG-Powered Urban Search | LlamaIndex over planning PDFs — query by intent, not keywords |
| Geospatial Impact Analysis | PostGIS shadow casting, proximity checks (e.g. schools within 2km of construction) |
| Semantic Vector Storage | pgvector stores and queries high-dimensional embeddings for text and spatial features |

### 4. Infrastructure & DevOps

| Feature | Description |
|---------|-------------|
| Sovereign Object Storage | MinIO manages LiDAR, satellite imagery, CityGML — S3-compatible, cloud-ready |
| Infrastructure as Code | Terraform provisions VPCs, RDS+PostGIS, EKS in AWS eu-central-1 (Frankfurt) |
| Observability | Health checks across Node.js and Python services, gRPC bridge monitoring |

---

## 📁 Project Structure

```
universal-urban-intel/
├── apps/
│   ├── frontend/             # Next.js 14, Tailwind, Shadcn/UI, Mapbox GL JS
│   ├── backend/              # NestJS — GraphQL Gateway, Auth, BullMQ
│   └── ai-service/           # FastAPI — LlamaIndex, PostGIS, gRPC Server
├── shared/
│   ├── types/                # Shared TypeScript interfaces & Zod schemas
│   └── protos/               # gRPC Protocol Buffers (.proto contracts)
├── infra/
│   └── terraform/            # IaC for AWS eu-central-1 (Frankfurt)
├── .github/
│   └── workflows/
│       ├── test.yml          # Vitest & Pytest
│       ├── build.yml         # Docker multi-arch (AMD64/ARM64)
│       └── deploy.yml        # fly.io / self-hosted K8s
├── docker-compose.yml        # PostgreSQL+PostGIS, Redis, MinIO
├── turbo.json                # Turborepo config
└── README.md
```

---

## 🚀 Quick Start

**Prerequisites:** Docker, Node.js 20+, Python 3.11+

```bash
# 1. Start infrastructure
docker-compose up -d

# 2. Install JS dependencies
npm install

# 3. Run all services in dev mode
npm run dev
```

**Services:**
- Frontend: http://localhost:3000
- GraphQL Playground: http://localhost:4000/graphql
- AI Service: http://localhost:8000/docs
- MinIO Console: http://localhost:9001

---

## 🛠️ Tech Stack

| Layer | Technology | Complexity |
|-------|------------|------------|
| 3D Urban Twin | Mapbox GL JS + Next.js 14 | High (UI/UX) |
| Cross-Service Sync | gRPC + Protobuf | Senior (Distributed Systems) |
| Spatial Querying | PostGIS + FastAPI | Expert (Backend) |
| Document Intelligence | LlamaIndex + pgvector | Cutting Edge (AI) |
| Cloud Sovereignty | Terraform + MinIO | Lead (DevOps/Legal) |

---

## 🌍 Data Sovereignty & GDPR

All infrastructure is provisioned in **eu-central-1 (Frankfurt)** to ensure GDPR-compliant data residency. MinIO provides on-premise object storage that mirrors S3 behavior without data leaving the sovereign boundary.

---

## 📄 License

MIT
