\# SmartWaste — Microservices-Based Smart Waste Management System



An event-driven, service-oriented Smart Waste Management platform built with \*\*Spring Boot 3\*\*, \*\*Spring Cloud (Eureka, Gateway, OpenFeign)\*\*, \*\*JWT Security\*\*, \*\*PostgreSQL\*\*, \*\*React (Vite)\*\*, \*\*Docker\*\*, and \*\*Terraform\*\*.



\## Live Deployment \& Repositories

\* \*\*Live Web Dashboard:\*\* https://smartwaste-dashboard-4orl.onrender.com

\* \*\*Backend Microservices Repo:\*\* https://github.com/MonikaMithra07/smartwaste-microservices

\* \*\*Frontend React UI Repo:\*\* https://github.com/MonikaMithra07/smartwaste-ui



\## System Architecture



```text

\[React + Vite UI :5173] 

&#x20;        │

&#x20;        ▼

\[API Gateway :8080] ──(lb:// Round-Robin)──► \[Eureka Discovery Server :8761]

&#x20;        │

&#x20;        ├──► \[Auth Service]      (JWT Issuance \& BCrypt Role Security)

&#x20;        ├──► \[Bin Service]       (IoT Fill-Level Telemetry \& Threshold Alerts)

&#x20;        ├──► \[Citizen Service]   (Overflow \& Issue Reporting)

&#x20;        ├──► \[Route Service]     (OpenFeign -> Bin Service | Route Optimization)

&#x20;        └──► \[Dispatch Service]  (OpenFeign -> Route Service | Pickup Scheduling)

&#x20;                   │

&#x20;                   ▼

&#x20;           \[PostgreSQL DB]

