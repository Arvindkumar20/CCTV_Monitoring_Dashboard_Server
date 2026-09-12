

import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import "dotenv/config";

import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// Import routes
import authRoutes from "./routes/auth.routes.js";
import { categoryRouter } from "./routes/category.routes.js";
import { subCategoryRouter } from "./routes/subCategory.routes.js";
import { nestedSubCategoryRoutes } from "./routes/nestedSubCategory.routes.js";
import { cameraRoter } from "./routes/camera.routes.js";
import { guardianRouter } from "./routes/guardian.routes.js";
import { dashboardRouter } from "./routes/dashboard.routes.js";
import { streamRouter } from "./routes/stream.routes.js";
import { settingsRoutes } from "./routes/settings.routes.js";
import { storageRouter } from "./routes/storageRoutes.js";
import { NVRRouter } from "./routes/nvrRoutes.js";
import { RecordingRoute } from "./routes/recordingRoutes.js";
import { fileURLToPath } from "url";

// Load env vars
dotenv.config();

const app = express();
// ==================== STATIC CLIENT ====================

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const clientDistPath = path.resolve(__dirname, "../../client/dist");

// console.log("📦 Client path:", clientDistPath);
// console.log("📦 Client exists:", fs.existsSync(clientDistPath));

// app.use(express.static(clientDistPath));

// ==================== DIRECTORY SETUP ====================
const uploadsDir = path.join(process.cwd(), "uploads");
const streamsDir = path.join(process.cwd(), "streams");

// Create directories if they don't exist
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Uploads directory created');
}

if (!fs.existsSync(streamsDir)) {
  fs.mkdirSync(streamsDir, { recursive: true });
  console.log('📁 Streams directory created');
}

// ==================== MIDDLEWARE ====================

// Body parser - increased limit for file uploads/camera data
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Compression
app.use(compression());

// Cookie parser for JWT cookies
app.use(cookieParser());

// ==================== CORS CONFIGURATION ====================
// IMPORTANT: CORS must be applied BEFORE any routes that need it

// Option 1: Using the cors package with custom configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN, // Your frontend URL
  methods: ['GET', 'HEAD', 'OPTIONS', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));




// ==================== STATIC FILE SERVING ====================
// Serve static files with CORS already applied via the cors middleware above
app.use("/uploads", express.static(uploadsDir));
app.use("/streams", express.static(streamsDir));




// ==================== SECURITY HEADERS ====================
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        imgSrc: ["'self'", "data:", "blob:", "*"],
        connectSrc: ["'self'", "*"],
        mediaSrc: ["'self'", "blob:", "*"], // Allow video streams
      },
    },
  })
);

// ==================== REQUEST LOGGING ====================
if (process.env.NODE_ENV === "development") {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
    next();
  });
}

// ==================== ROUTES ====================
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRouter);
app.use("/api/sub-categories", subCategoryRouter);
app.use("/api/nested-subcategories", nestedSubCategoryRoutes);
app.use("/api/cameras", cameraRoter);
app.use("/api/guardians", guardianRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/streams", streamRouter);
app.use('/api/storage', storageRouter);
app.use('/api/nvr', NVRRouter);
app.use('/api/recordings', RecordingRoute);
app.use("/api/settings", settingsRoutes);

// ==================== PUBLIC ROUTES ====================
app.use("/streams", express.static(path.join(process.cwd(), "streams"), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith(".m3u8")) {
      res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
      res.setHeader("Access-Control-Allow-Origin", "*");
    } else if (filePath.endsWith(".ts")) {
      res.setHeader("Content-Type", "video/mp2t");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
      res.setHeader("Access-Control-Allow-Origin", "*");
    }
  },
  etag: false,
  lastModified: false,
  maxAge: 0,
}));
// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || "1.0.0",
  });
});

// Test endpoint to verify API is working
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is working",
    endpoints: {
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        refreshToken: "POST /api/auth/refresh-token",
        logout: "POST /api/auth/logout",
        profile: "GET /api/auth/profile",
      },
    },
  });
});

// ==================== ERROR HANDLING ====================

// 404 handler - This should be after all routes
app.use(notFound);

// Global error handler - This should be last
app.use(errorHandler);

export default app;








// import express from "express";
// import dotenv from "dotenv";
// import helmet from "helmet";
// import cors from "cors";
// import compression from "compression";
// import cookieParser from "cookie-parser";
// import path from "path";
// import fs from "fs";
// import "dotenv/config";
// import { fileURLToPath } from "url";

// import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// // Import FFmpeg utilities
// // import CameraService from "./services/CameraService.js";

// // Import routes
// import authRoutes from "./routes/auth.routes.js";
// import { categoryRouter } from "./routes/category.routes.js";
// import { subCategoryRouter } from "./routes/subCategory.routes.js";
// import { nestedSubCategoryRoutes } from "./routes/nestedSubCategory.routes.js";
// import { cameraRoter } from "./routes/camera.routes.js";
// import { guardianRouter } from "./routes/guardian.routes.js";
// import { dashboardRouter } from "./routes/dashboard.routes.js";
// import { streamRouter } from "./routes/stream.routes.js";
// import { settingsRoutes } from "./routes/settings.routes.js";
// import { storageRouter } from "./routes/storageRoutes.js";
// import { NVRRouter } from "./routes/nvrRoutes.js";
// import { RecordingRoute } from "./routes/recordingRoutes.js";
// import { getFFmpegInstance, getFfmpegPath, verifyFfmpeg } from "./utils/ffmpeg.js";
// import { cameraService } from "./services/camera.service.js";

// // Load env vars
// dotenv.config();

// const app = express();

// // ==================== FFMPEG INITIALIZATION ====================
// // Initialize FFmpeg at startup
// // let cameraService = null;

// // ==================== FFMPEG INITIALIZATION ====================
// const SYSTEM_FFMPEG_PATHS = [
//   '/usr/local/bin/ffmpeg',      // Intel Mac
//   '/opt/homebrew/bin/ffmpeg',   // Apple Silicon Mac
//   '/usr/bin/ffmpeg',            // Linux
//   '/usr/local/bin/ffmpeg',      // Linux fallback
// ];

// let ffmpegInitialized = false;
// let ffmpegPath = null;

// const initializeFFmpeg = async() => {
//   try {
//     // Try system FFmpeg first
//     for (const sysPath of SYSTEM_FFMPEG_PATHS) {
//       if (fs.existsSync(sysPath)) {
//         ffmpegPath = sysPath;
//         break;
//       }
//     }
    
//     // Try which command
//     if (!ffmpegPath) {
//       try {
//         const { execSync } = await import('child_process');
//         const whichPath = execSync('which ffmpeg', { encoding: 'utf8' }).trim();
//         if (whichPath && fs.existsSync(whichPath)) {
//           ffmpegPath = whichPath;
//         }
//       } catch (_) {}
//     }
    
//     if (ffmpegPath) {
//       ffmpeg.setFfmpegPath(ffmpegPath);
//       console.log(`✅ FFmpeg initialized: ${ffmpegPath}`);
      
//       // ✅ Verify version
//       try {
//         const { execSync } = await import('child_process');
//         const version = execSync(`${ffmpegPath} -version`, { encoding: 'utf8' }).split('\n')[0];
//         console.log(`📌 FFmpeg version: ${version}`);
//       } catch (_) {}
      
//       ffmpegInitialized = true;
//       return true;
//     }
    
//     console.error('❌ FFmpeg not found! Please install FFmpeg.');
//     ffmpegInitialized = false;
//     return false;
    
//   } catch (error) {
//     console.error('❌ FFmpeg initialization failed:', error.message);
//     ffmpegInitialized = false;
//     return false;
//   }
// };

// // Initialize FFmpeg
// initializeFFmpeg();

// // Initialize FFmpeg on startup


// // ==================== STATIC CLIENT ====================
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // const clientDistPath = path.resolve(__dirname, "../../client/dist");
// // console.log("📦 Client path:", clientDistPath);
// // console.log("📦 Client exists:", fs.existsSync(clientDistPath));
// // app.use(express.static(clientDistPath));

// // ==================== DIRECTORY SETUP ====================
// const uploadsDir = path.join(process.cwd(), "uploads");
// const streamsDir = path.join(process.cwd(), "streams");

// // Create directories if they don't exist
// if (!fs.existsSync(uploadsDir)) {
//   fs.mkdirSync(uploadsDir, { recursive: true });
//   console.log('📁 Uploads directory created');
// }

// if (!fs.existsSync(streamsDir)) {
//   fs.mkdirSync(streamsDir, { recursive: true });
//   console.log('📁 Streams directory created');
// }

// // ==================== MIDDLEWARE ====================
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true, limit: "10mb" }));
// app.use(compression());
// app.use(cookieParser());

// // ==================== CORS CONFIGURATION ====================
// const corsOptions = {
//   origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
//   methods: ['GET', 'HEAD', 'OPTIONS', 'POST', 'PUT', 'DELETE', 'PATCH'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
//   credentials: true,
//   optionsSuccessStatus: 200
// };

// app.use(cors(corsOptions));

// // ==================== STATIC FILE SERVING ====================
// app.use("/uploads", express.static(uploadsDir));
// app.use("/streams", express.static(streamsDir));

// // ==================== SECURITY HEADERS ====================
// app.use(
//   helmet({
//     crossOriginResourcePolicy: { policy: "cross-origin" },
//     contentSecurityPolicy: {
//       directives: {
//         defaultSrc: ["'self'"],
//         styleSrc: ["'self'", "'unsafe-inline'"],
//         scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
//         imgSrc: ["'self'", "data:", "blob:", "*"],
//         connectSrc: ["'self'", "*"],
//         mediaSrc: ["'self'", "blob:", "*"],
//       },
//     },
//   })
// );

// // ==================== REQUEST LOGGING ====================
// if (process.env.NODE_ENV === "development") {
//   app.use((req, res, next) => {
//     const timestamp = new Date().toISOString();
//     console.log(`[${timestamp}] ${req.method} ${req.path}`);
//     next();
//   });
// }

// // ==================== MIDDLEWARE: Inject Camera Service ====================
// app.use((req, res, next) => {
//   req.cameraService = cameraService;
//   req.ffmpegAvailable = ffmpegInitialized;
//   next();
// });

// // ==================== ROUTES ====================
// app.use("/api/auth", authRoutes);
// app.use("/api/categories", categoryRouter);
// app.use("/api/sub-categories", subCategoryRouter);
// app.use("/api/nested-subcategories", nestedSubCategoryRoutes);
// app.use("/api/cameras", cameraRoter);
// app.use("/api/guardians", guardianRouter);
// app.use("/api/dashboard", dashboardRouter);
// app.use("/api/streams", streamRouter);
// app.use('/api/storage', storageRouter);
// app.use('/api/nvr', NVRRouter);
// app.use('/api/recordings', RecordingRoute);
// app.use("/api/settings", settingsRoutes);

// // ==================== EXTRA ROUTES FOR STREAM MANAGEMENT ====================

// // Get FFmpeg status
// app.get("/api/ffmpeg/status", (req, res) => {
//   try {
//     const instance = getFFmpegInstance();
//     res.status(200).json({
//       success: true,
//       initialized: ffmpegInitialized,
//       path: instance.path,
//       version: instance.version,
//       supportsReconnect: instance.supportsReconnect,
//       activeStreams: cameraService?.getActiveStreams() || {},
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       initialized: false,
//       error: error.message,
//     });
//   }
// });

// // Get all active streams
// app.get("/api/streams/active", (req, res) => {
//   try {
//     if (!cameraService) {
//       return res.status(503).json({
//         success: false,
//         error: 'Camera service not available',
//       });
//     }
    
//     const streams = cameraService.getActiveStreams();
//     res.status(200).json({
//       success: true,
//       streams,
//       total: Object.keys(streams).length,
//       ffmpegAvailable: ffmpegInitialized,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message,
//     });
//   }
// });

// // Stream control endpoints
// app.post("/api/streams/:cameraId/start", async (req, res) => {
//   try {
//     const { cameraId } = req.params;
//     const { rtspUrl, options = {} } = req.body;
    
//     if (!rtspUrl) {
//       return res.status(400).json({
//         success: false,
//         error: 'RTSP URL is required',
//       });
//     }
    
//     if (!cameraService || !ffmpegInitialized) {
//       return res.status(503).json({
//         success: false,
//         error: 'FFmpeg/Camera service not available',
//       });
//     }
    
//     const result = await cameraService.startStream(cameraId, rtspUrl, options);
    
//     res.status(200).json({
//       success: true,
//       ...result,
//     });
//   } catch (error) {
//     console.error('Error starting stream:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message,
//     });
//   }
// });

// app.post("/api/streams/:cameraId/stop", async (req, res) => {
//   try {
//     const { cameraId } = req.params;
    
//     if (!cameraService) {
//       return res.status(503).json({
//         success: false,
//         error: 'Camera service not available',
//       });
//     }
    
//     const result = await cameraService.stopStream(cameraId);
    
//     res.status(200).json({
//       success: true,
//       stopped: result,
//       message: result ? 'Stream stopped successfully' : 'No active stream found',
//     });
//   } catch (error) {
//     console.error('Error stopping stream:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message,
//     });
//   }
// });

// // ==================== PUBLIC ROUTES ====================
// app.get("/health", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Server is running",
//     timestamp: new Date().toISOString(),
//     uptime: process.uptime(),
//     environment: process.env.NODE_ENV,
//     version: process.env.npm_package_version || "1.0.0",
//     ffmpeg: {
//       available: ffmpegInitialized,
//       path: ffmpegInitialized ? getFfmpegPath() : 'Not available',
//     },
//     // streams: {
//     //   active: cameraService ? Object.keys(cameraService.getActiveStreams()).length : 0,
//     //   directory: streamsDir,
//     // },
//   });
// });

// app.get("/api/test", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "API is working",
//     ffmpeg: {
//       available: ffmpegInitialized,
//     },
//     endpoints: {
//       auth: {
//         register: "POST /api/auth/register",
//         login: "POST /api/auth/login",
//         refreshToken: "POST /api/auth/refresh-token",
//         logout: "POST /api/auth/logout",
//         profile: "GET /api/auth/profile",
//       },
//       streams: {
//         start: "POST /api/streams/:cameraId/start",
//         stop: "POST /api/streams/:cameraId/stop",
//         active: "GET /api/streams/active",
//         status: "GET /api/ffmpeg/status",
//       },
//     },
//   });
// });

// // ==================== ERROR HANDLING ====================
// app.use(notFound);
// app.use(errorHandler);

// // ==================== EXPORT APP ====================
// export default app;