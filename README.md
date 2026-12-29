# CCTV Monitoring Dashboard

A secure and scalable CCTV Monitoring Dashboard built for real-time surveillance management, live camera monitoring, AI-based detection alerts, recording management, and role-based access control.

> **Note:** This README lists the features available in this software codebase. Some features are fully available, some require setup/configuration, and some are present but not fully working yet. Features marked as not fully working can be activated/completed later as needed.

---
## for complete code and guidance contact me

# Screenshots

## Landing Page
<div style="center" >
  <img src="./screenshots/landing-page.png" />
</div>

## Dashboard Page
<div style="center" >
  <img src="./screenshots/dashboard.png" />
</div>

## Login Page
<div style="center" >
  <img src="./screenshots/login-page.png" />
</div>

## Category MGMT Page
<div style="center" >
  <img src="./screenshots/category-mgmt.png" />
</div>

## Camera MGMT Page
<div style="center" >
  <img src="./screenshots/camera-mgmt.png" />
</div>

## camera settings Page
<div style="center" >
  <img src="./screenshotscamera-settings.png" />
</div>

## Live Cameras 
<div style="center" >
  <img src="./screenshots/live.png" />
</div>


## Cameras Recording
<div style="center" >
  <img src="./screenshots/recording.png" />
</div>


## General Settings  
<div style="center" >
  <img src="./screenshots/general-settings.png" />
</div>

## Profile Settings  
<div style="center" >
  <img src="./screenshots/profile-settings.png" />
</div>

## Theme Settings  
<div style="center" >
  <img src="./screenshots/theme-settings.png" />
</div>

## Profile Settings  
<div style="center" >
  <img src="./screenshots/profile-settings.png" />
</div>

## Password Settings  
<div style="center" >
  <img src="./screenshots/system-settings.png" />
</div>

## Status Legend

| Status | Meaning |
|---|---|
| ✅ Available | Feature is implemented and available in the project |
| ⚙️ Requires Setup | Feature is implemented but needs configuration/services/credentials to work |
| ⚠️ Not Fully Working Yet | Feature is present in the codebase but not fully working right now; can be activated/fixed later |

---

## Overview

The CCTV Monitoring Dashboard provides a web-based platform for organizations (schools/institutions/offices) to monitor cameras, manage users/guardians, view live streams, receive detection alerts, manage recordings, and control access through permissions.

The system includes:
- **Frontend:** React + Vite dashboard/admin panel + parent portal
- **Backend:** Node.js + Express REST API + Socket.IO
- **Database:** MongoDB (Mongoose)
- **Streaming:** RTSP → FFmpeg → HLS (`.m3u8`/`.ts`)
- **AI Detection:** Python detector service (person/fire/smoke)
- **Deployment:** Docker/Nginx/PM2 support

---

## Features (Complete List)

### 1. Public / Access & Authentication
- ✅ Landing page.
- ✅ Admin/User login page.
- ✅ User registration/create account page (`/register`).
- ✅ JWT-based authentication.
- ✅ Refresh token support.
- ✅ Logout / logout-all sessions support (backend).
- ✅ Protected routes for dashboard pages.
- ✅ Profile fetch/update support.
- ✅ Change password support.
- ✅ Socket authentication token endpoint.
- ⚙️ Forgot password / reset password / email verification / resend verification APIs are present (needs email/SMTP configuration and frontend flow usage). 
- ⚙️ Email delivery (Nodemailer dependency/config present) needs SMTP setup.

### 2. Role-Based Access Control (RBAC) & User Management
- ✅ Role-based protected backend routes.
- ✅ Feature-permission based access control (`requireFeature` middleware).
- ✅ Role Management page (admin UI).
- ✅ Create/update/delete managed users (admin role management APIs).
- ✅ Granular permissions support (feature/action style permissions).
- ✅ Resource access support for assigned cameras/permissions.
- ✅ Super-admin style access handling in backend logic.
- ⚠️ Some advanced permission/resource-assignment workflows may need further testing/polish depending on environment.

### 3. Dashboard & Monitoring Overview
- ✅ Admin dashboard overview page.
- ✅ Dashboard stats/cards.
- ✅ Camera stats API.
- ✅ Guardian stats API.
- ✅ Category stats API.
- ✅ Recent activity/log summary support.
- ✅ System status API (`/api/system/status`) for detection, streams, uptime, memory, and automatic recording state.

### 4. Camera Management
- ✅ Add camera.
- ✅ Edit camera.
- ✅ Delete camera.
- ✅ View camera details.
- ✅ List cameras with pagination/filter support.
- ✅ Search cameras.
- ✅ Recent cameras.
- ✅ Camera stats.
- ✅ Bulk delete cameras.
- ✅ Bulk status update.
- ✅ Toggle camera status.
- ✅ Update stream status.
- ✅ Export cameras.
- ✅ Validate RTSP URL.
- ✅ Get camera by RTSP URL.
- ✅ Camera grouping/filtering by category / sub-category / nested sub-category.
- ✅ Camera ownership/resource authorization checks.

### 5. Category / Location Hierarchy Management
- ✅ Category management (CRUD).
- ✅ Sub-category management (CRUD).
- ✅ Nested sub-category management (CRUD).
- ✅ 3rd-level category toggle in settings.
- ✅ Camera assignment under hierarchy (main/sub/nested category).

### 6. Live Camera Streaming (Real-Time Monitoring)
- ✅ Live camera dashboard/view.
- ✅ Multi-camera grid view.
- ✅ Camera list view.
- ✅ Camera filters and stats UI components.
- ✅ Start stream.
- ✅ Stop stream.
- ✅ Restart stream.
- ✅ Stream status/check APIs.
- ✅ Active streams listing.
- ✅ Stream dashboard stats/summary.
- ✅ HLS stream generation using FFmpeg.
- ✅ HLS playlist/segment serving (`/streams/*.m3u8`, `*.ts`).
- ✅ Low-latency oriented HLS settings (short segments, no-cache headers).
- ✅ Stream manager with monitoring/restart/cleanup logic.
- ✅ MediaMTX configuration present (`server/mediamtx`).
- ⚙️ Live streaming requires working RTSP camera URLs, FFmpeg, and proper network/server configuration.
- ⚠️ WebRTC streaming service/route is present but not fully working/end-to-end integrated yet (can be activated/completed later).

### 7. AI Detection (Person / Fire / Smoke)
- ✅ Python AI detector service (`server/detector-ai`).
- ✅ Person detection support.
- ✅ Fire detection support.
- ✅ Smoke detection support.
- ✅ Detection worker/manager architecture.
- ✅ Per-camera detection settings (confidence, cooldown, frame sample rate etc.).
- ✅ Detection start/bootstrap for active cameras.
- ✅ Detection status API (camera/all).
- ✅ Toggle detection API.
- ✅ Test detection API.
- ✅ Detection rules/schedule support.
- ✅ Camera schedule preset API (school hours / office hours / 24x7 / night / weekday etc.).
- ✅ Manual schedule override support.
- ✅ Detection reload on camera setting changes.
- ✅ Snapshot path handling for detection events.
- ⚙️ Requires Python detector environment, model/files, and detector service running (`npm run dev:detector` / Python setup).

### 8. Alerts & Real-Time Notifications
- ✅ Alerts center page.
- ✅ Alert listing.
- ✅ Alert stats.
- ✅ Failed alerts view.
- ✅ Alert detail support.
- ✅ Acknowledge alert.
- ✅ Retry failed alert.
- ✅ Delete alert.
- ✅ Real-time alert updates via Socket.IO.
- ✅ In-app notification creation and storage.
- ✅ Notification bell/UI components.
- ✅ Unread count / mark read / mark all read / delete notification APIs.
- ✅ Alert retry background job.
- ⚙️ Push notifications (Web Push/VAPID) are implemented but require valid VAPID keys and browser permission/setup.
- ⚠️ Some external alert channels (SMS/WhatsApp/email alert delivery) may not be fully configured/working in all environments; can be activated with proper credentials.

### 9. Recording Management
- ✅ Recording dashboard/page.
- ✅ Start manual recording.
- ✅ Stop manual recording.
- ✅ List recordings.
- ✅ Active recordings list.
- ✅ Recording details by ID.
- ✅ Recording status support.
- ✅ Download recording.
- ✅ Playback recording.
- ✅ Stream recording URL.
- ✅ Generate/get thumbnail.
- ✅ Recording segments endpoint.
- ✅ Trim recording.
- ✅ Merge recordings.
- ✅ Share recording.
- ✅ Schedule recording.
- ✅ Export recordings.
- ✅ Filter recordings by date range.
- ✅ Filter recordings by camera.
- ✅ Filter recordings by child.
- ✅ Recording stats.
- ✅ Bulk delete recordings.
- ✅ Automatic interrupted recording reconciliation on server startup.
- ✅ Playable failed recording recovery attempt on startup.

### 10. Automatic Recording (Human Detection Based)
- ✅ Automatic recording coordinator/service.
- ✅ Per-camera automatic recording settings API.
- ✅ Human-detection triggered automatic recording flow.
- ✅ Minimum/maximum recording duration handling.
- ✅ Safe startup/finalization/recovery logic for recordings.
- ✅ Recording lease/ownership handling to avoid duplicate active recordings.
- ⚙️ Requires detection service + camera stream + storage path permissions to work properly.

### 11. Storage Management
- ✅ Storage settings/config APIs.
- ✅ Storage usage API.
- ✅ Storage metrics API.
- ✅ Storage availability check.
- ✅ Local storage support for recordings.
- ✅ Storage UI tab/components.
- ⚙️ Local storage requires valid writable storage path.
- ⚠️ Cloud storage is present in config/code structure but not fully working/end-to-end supported yet (can be activated/completed later).
- ⚠️ External storage connect/disconnect/config is present but may not be fully working in all setups yet (can be activated/completed later).

### 12. NVR / DVR Integration
- ✅ NVR device management APIs/UI tab.
- ✅ Add NVR device.
- ✅ List/get/update/delete NVR device.
- ✅ Test NVR connection.
- ✅ Fetch cameras from NVR (ONVIF/generic flow).
- ✅ Start NVR recording.
- ✅ Stop NVR recording.
- ✅ Get NVR camera stream URL.
- ⚙️ Requires reachable NVR device, correct credentials, protocol, and network access.
- ⚠️ NVR recording/control is brand/protocol dependent and not fully working for every NVR yet (can be activated/extended later).

### 13. Guardian / Parent Management
- ✅ Guardian management dashboard.
- ✅ Add guardian.
- ✅ Edit guardian.
- ✅ Delete guardian.
- ✅ Guardian details page.
- ✅ Guardian search/lookup.
- ✅ Guardian filters.
- ✅ Guardian stats.
- ✅ Export guardians.
- ✅ Import guardians.
- ✅ Bulk upload guardians.
- ✅ Bulk delete guardians.
- ✅ Bulk status update.
- ✅ Guardian login history.
- ✅ Reset guardian password.
- ✅ Toggle guardian status.
- ✅ Class/section/group lookup APIs for mapping.
- ✅ Student assignment to guardian.
- ✅ Remove student from guardian.
- ✅ List guardian students.

### 14. Student / Child Mapping
- ✅ Student details support in guardian records.
- ✅ Add student modal/form flow.
- ✅ Student table/list in guardian management.
- ✅ Parent portal child cards/list.
- ✅ Camera/monitoring association through guardian-student mapping.

### 15. Parent Portal
- ✅ Parent portal page.
- ✅ Guardian/parent login flow.
- ✅ Parent dashboard data.
- ✅ View assigned children/students.
- ✅ Live feed screen for assigned camera/child.
- ✅ Live feed controls.
- ✅ Video status overlay.
- ✅ Stream quality indicator.
- ✅ No-camera feed state.
- ✅ Secure/limited portal-oriented APIs.

### 16. Settings & System Configuration
- ✅ System settings page.
- ✅ School/organization info settings.
- ✅ Branding settings.
- ✅ Profile settings.
- ✅ Preferences settings.
- ✅ Security settings.
- ✅ Change password from settings.
- ✅ 3rd-level category toggle.
- ✅ Storage settings section.
- ✅ Theme/settings context support in frontend.

### 17. Activity Logs / Audit Views
- ✅ Activity logs page.
- ✅ Guardian logs table.
- ✅ Failed logs table.
- ✅ Camera downtime table.
- ✅ Log tabs/filters/pagination UI components.

### 18. Security & Platform Features
- ✅ Helmet security headers.
- ✅ CORS configuration.
- ✅ Cookie parser.
- ✅ Compression.
- ✅ Request body size limits.
- ✅ Static uploads/streams serving.
- ✅ Health check endpoint (`/health`).
- ✅ API test endpoint (`/api/test`).
- ✅ Graceful shutdown handling (server + DB + recordings).
- ✅ Error handling middleware.
- ⚙️ Rate limiting / sanitization packages are included in backend dependencies; production hardening should be validated per deployment.

### 19. DevOps / Deployment / Developer Support
- ✅ Dockerfiles for client/server.
- ✅ `docker-compose.yml` for app services.
- ✅ Nginx config files.
- ✅ PM2 ecosystem config.
- ✅ Environment example files (`.env.example`).
- ✅ Separate client/server package scripts.
- ✅ Concurrent dev script for detector + server + client.
- ✅ Production build/start scripts.
- ⚙️ Docker/production deployment requires correct env values, volumes, network, FFmpeg, Python detector setup, and domain/proxy configuration.

---

## Feature Notes (Important)

- **WebRTC live view:** Present in codebase, but currently not fully working/end-to-end ready. ⚠️
- **Cloud recording storage/download:** Present in code/config, but currently not fully supported/working end-to-end. ⚠️
- **External storage workflow:** Present, but may need additional device/OS-specific setup and validation. ⚠️
- **NVR integration:** Basic structure exists; full compatibility depends on NVR brand/model/protocol and may need activation/fixes. ⚠️
- **Push notifications:** Implemented, but needs VAPID keys and browser permission. ⚙️
- **Forgot/reset/verify email flows:** Backend endpoints exist; complete end-to-end usage depends on SMTP config and UI flow. ⚙️
- **AI detection/auto recording:** Implemented, but needs detector runtime, camera RTSP access, FFmpeg, and storage permissions. ⚙️

---

## Technology Stack

### Frontend
- React.js (Vite)
- React Router
- Tailwind CSS
- Radix UI / shadcn-style UI components
- TanStack React Query
- Axios
- Socket.IO Client
- HLS.js
- React Hook Form + Zod
- Lucide Icons
- Sonner / React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- Socket.IO
- JWT Authentication
- FFmpeg / fluent-ffmpeg
- MediaMTX (streaming config)
- Web Push
- Nodemailer
- Multer
- Winston / Morgan

### AI / Detection
- Python detector service (`detector-ai`)
- OpenCV / YOLO-based detection workflow (project detector module)

### Infrastructure / Deployment
- Docker / Docker Compose
- Nginx
- PM2
- AWS/VPS compatible deployment

---

## Project Structure (High Level)

```text
.
├── client/                 # React frontend (admin dashboard + parent portal)
├── server/                 # Express backend API
│   ├── src/
│   │   ├── controllers/    # API controllers
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic (streaming, detection, recording, alerts, etc.)
│   │   ├── models/         # MongoDB models
│   │   ├── middlewares/    # Auth, validation, permissions, error handling
│   │   ├── jobs/           # Cron/background jobs
│   │   └── utils/          # Helpers/utilities
│   ├── detector-ai/        # Python detection service
│   ├── mediamtx/           # MediaMTX streaming config
│   └── recordings/         # Recording storage (runtime)
├── docs/                   # Documentation
├── docker-compose.yml
├── ecosystem.config.js
└── README.md
```

---

## Setup (Local Development)

### Prerequisites
- Node.js (LTS recommended)
- npm
- MongoDB
- FFmpeg (available on system or configured path)
- Python 3.x (for detector-ai, if using AI detection)
- RTSP camera source (for live stream testing)

### 1. Clone Repository
```bash
git clone https://github.com/Arvindkumar20/CCTV_Monitoring_Dashboard.git
cd CCTV_Monitoring_Dashboard
```

### 2. Install Dependencies
```bash
npm install
cd client && npm install
cd ../server && npm install
```

### 3. Configure Environment Variables
Create/configure env files:
- Root `.env` (if used in your setup)
- `server/.env` (or use `server/.env.example` as reference)
- `client/.env` (or use `client/.example.env`)

Important server variables (examples):
- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `CORS_ORIGIN`
- `HLS_BASE_PATH`
- `HLS_PUBLIC_PATH`
- `FFMPEG_PATH` (optional if FFmpeg is in PATH)
- SMTP/VAPID/cloud credentials (only for related features)

### 4. Run Development
From project root:
```bash
npm run dev
```

This runs:
- detector (Python)
- backend server
- frontend client

Or run separately:
```bash
npm run dev:server
npm run dev:client
npm run dev:detector
```

---

## Build / Production

### Build frontend
```bash
npm run build
```

### Start with PM2
```bash
npm run prod
```

### Docker
```bash
docker-compose up --build
```

> For production, also configure Nginx, HTTPS, env secrets, storage volumes, FFmpeg, detector runtime, and camera network access.

---

## Main Modules (UI)

- Dashboard
- Live Cameras
- Camera Management
- Categories / Sub-categories / Nested Sub-categories
- Guardians
- Parent Portal
- Alerts Center
- Recordings
- Storage
- NVR Devices
- Settings
- Activity Logs
- Role Management

---

## API Modules (Backend)

- `/api/auth`
- `/api/role-management`
- `/api/categories`
- `/api/sub-categories`
- `/api/nested-subcategories`
- `/api/cameras`
- `/api/guardians`
- `/api/dashboard`
- `/api/streams`
- `/api/storage`
- `/api/nvr`
- `/api/recordings`
- `/api/settings`
- `/api/notifications`
- `/api/push`
- `/api/alert`
- `/api/detection`
- `/api/cameras-settings`
- `/api/system/status`

---

## Future Enhancements / Pending Improvements

- Complete and stabilize WebRTC live streaming. ⚠️
- Complete cloud storage upload/download/playback support. ⚠️
- Improve external storage device workflows. ⚠️
- Expand NVR brand compatibility and controls. ⚠️
- Add more automated tests and monitoring.
- Improve deployment documentation and production hardening.

---

## Author

**Arvind Kumar**  
MERN Stack Developer

---

## Repository

https://github.com/Arvindkumar20/CCTV_Monitoring_Dashboard
