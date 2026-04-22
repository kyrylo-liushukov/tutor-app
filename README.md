## Overview
An interactive educational platform designed to provide personalized learning experiences through AI-driven tutoring.
---
### Architecture
![App Flow](images/app-architecture.png)
Key components:
- **tutor-ui** - The React-based frontend application where users interact with the system.
- **nginx** - Acts as a reverse proxy and API gateway, routing incoming HTTP traffic to the appropriate backend services.
- **tutor-bff** - A Spring Boot application handling the core business logic.
- **piper** - A Flask TTS service to generate spoken audio from text.
---
### System Flow
![App Flow](images/app-flow.png)
---
## Installation & Usage
### 1. Build & Run with Docker Compose
#### Build all images without cache:
```bash
docker-compose build --no-cache
```
#### Start the environment:
```bash
docker-compose up -d
```
### 2. Service Routes
- Tutor app is available at: `http://localhost`
