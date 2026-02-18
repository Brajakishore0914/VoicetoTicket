# VOICEFIX 360 - API Documentation

## Overview
This document outlines the API endpoints and data structures for VOICEFIX 360. The frontend is currently using simulated services, but these endpoints are ready for backend integration.

## Base URL
```
Production: https://api.voicefix360.com/v1
Development: http://localhost:3000/api/v1
Staging: https://staging-api.voicefix360.com/v1
```

## Authentication
All endpoints require Bearer token authentication (JWT):
```
Authorization: Bearer {jwt_token}
```

---

## 📝 Endpoints

### 1. Tickets

#### Create Ticket
```http
POST /tickets
Content-Type: multipart/form-data

{
  "audio_file": File,           // WAV/MP3 audio blob
  "language": "ja",             // Language code
  "category": "Backend",        // Issue category
  "priority": "high"            // Issue priority
}
```

**Response:**
```json
{
  "id": "TICKET-1645123456-abc7def9",
  "status": "assigned",
  "category": "Backend",
  "language": "Japanese",
  "transcription": "サーバーがダウンして...",
  "developer_id": "DEV-001",
  "developer_name": "Hanako Yamamoto",
  "created_at": "2024-02-18T17:30:00Z",
  "encrypted": {
    "algorithm": "AES-256-GCM",
    "secure": true
  }
}
```

---

#### Get Ticket
```http
GET /tickets/{ticket_id}
```

**Response:**
```json
{
  "id": "TICKET-1645123456-abc7def9",
  "status": "in-progress",
  "category": "Backend",
  "transcription": "サーバーがダウンして...",
  "developer": {
    "id": "DEV-001",
    "name": "Hanako Yamamoto",
    "avatar": "H",
    "status": "online"
  },
  "messages": [
    {
      "sender": "You",
      "text": "The server is down",
      "timestamp": "2024-02-18T17:31:00Z"
    }
  ],
  "created_at": "2024-02-18T17:30:00Z",
  "updated_at": "2024-02-18T17:35:00Z"
}
```

---

#### List User Tickets
```http
GET /tickets?status=assigned&sort=-created_at
```

**Query Parameters:**
- `status` - Filter by status (assigned, in-progress, resolved, on-hold)
- `category` - Filter by category
- `sort` - Sort order (-created_at, created_at)
- `limit` - Results per page (default: 20)
- `offset` - Pagination offset

**Response:**
```json
{
  "data": [
    { /* ticket object */ }
  ],
  "total": 42,
  "limit": 20,
  "offset": 0
}
```

---

#### Update Ticket Status
```http
PATCH /tickets/{ticket_id}
Content-Type: application/json

{
  "status": "resolved"
}
```

**Response:**
```json
{
  "id": "TICKET-1645123456-abc7def9",
  "status": "resolved",
  "updated_at": "2024-02-18T17:45:00Z"
}
```

---

### 2. Messages

#### Send Message
```http
POST /tickets/{ticket_id}/messages
Content-Type: application/json

{
  "text": "Can you check the error logs?",
  "sender_id": "USER-123"
}
```

**Response:**
```json
{
  "id": "MSG-456",
  "ticket_id": "TICKET-1645123456-abc7def9",
  "sender": {
    "id": "USER-123",
    "name": "You",
    "type": "user"
  },
  "text": "Can you check the error logs?",
  "encrypted": true,
  "timestamp": "2024-02-18T17:32:00Z"
}
```

---

#### Get Message History
```http
GET /tickets/{ticket_id}/messages?limit=50
```

**Response:**
```json
{
  "data": [
    {
      "id": "MSG-456",
      "sender": {
        "name": "You",
        "type": "user"
      },
      "text": "Server is down",
      "timestamp": "2024-02-18T17:30:00Z"
    },
    {
      "id": "MSG-457",
      "sender": {
        "name": "Hanako",
        "type": "developer"
      },
      "text": "I'm investigating now",
      "timestamp": "2024-02-18T17:31:00Z"
    }
  ],
  "total": 12
}
```

---

### 3. Developers

#### Get All Developers
```http
GET /developers
```

**Response:**
```json
{
  "data": [
    {
      "id": "DEV-001",
      "name": "Hanako Yamamoto",
      "title": "Backend Lead",
      "avatar": "H",
      "expertise": ["Backend", "Server", "Database"],
      "language": "Japanese",
      "status": "online",
      "response_time": "2-5 min"
    }
  ]
}
```

---

#### Get Developer Details
```http
GET /developers/{developer_id}
```

**Response:**
```json
{
  "id": "DEV-001",
  "name": "Hanako Yamamoto",
  "title": "Backend Lead",
  "avatar": "H",
  "expertise": ["Backend", "Server", "Database"],
  "language": "Japanese",
  "status": "online",
  "response_time": "2-5 min",
  "assigned_tickets": 3,
  "resolved_tickets": 28,
  "avg_resolution_time": "45 minutes"
}
```

---

### 4. Languages

#### Get Supported Languages
```http
GET /languages
```

**Response:**
```json
{
  "data": [
    {
      "code": "ja",
      "name": "Japanese",
      "native_name": "日本語",
      "flag": "🇯🇵"
    },
    {
      "code": "or",
      "name": "Odia",
      "native_name": "ଓଡ଼ିଆ",
      "flag": "🇮🇳"
    }
  ]
}
```

---

### 5. Transcription

#### Transcribe Audio
```http
POST /transcribe
Content-Type: multipart/form-data

{
  "audio_file": File,
  "language": "ja"
}
```

**Response:**
```json
{
  "transcription": "サーバーがダウンして、誰もアクセスできません",
  "language": "Japanese",
  "confidence": 0.95,
  "translated": "The server is down and no one can access it"
}
```

---

### 6. Category Detection

#### Detect Issue Category
```http
POST /detect-category
Content-Type: application/json

{
  "text": "The server is down",
  "language": "en"
}
```

**Response:**
```json
{
  "category": "Backend",
  "confidence": 0.92,
  "suggested_categories": ["Backend", "Infrastructure", "Server"]
}
```

---

### 7. Developer Assignment

#### Assign Developer
```http
POST /assign-developer
Content-Type: application/json

{
  "category": "Backend",
  "language": "ja",
  "priority": "high"
}
```

**Response:**
```json
{
  "developer_id": "DEV-001",
  "developer_name": "Hanako Yamamoto",
  "reason": "Expertise in Backend, Japanese speaker",
  "status": "assigned"
}
```

---

### 8. Analytics

#### Get Dashboard Stats
```http
GET /analytics/dashboard
```

**Response:**
```json
{
  "total_tickets": 156,
  "active_tickets": 12,
  "resolved_tickets": 140,
  "avg_resolution_time": "48 minutes",
  "online_developers": 4,
  "total_developers": 4,
  "encryption_status": "AES-256-GCM",
  "uptime": "99.9%"
}
```

---

## 🔐 Error Responses

### 400 Bad Request
```json
{
  "error": "INVALID_REQUEST",
  "message": "Audio file is required",
  "details": {
    "field": "audio_file",
    "reason": "Missing required field"
  }
}
```

### 401 Unauthorized
```json
{
  "error": "UNAUTHORIZED",
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "error": "FORBIDDEN",
  "message": "You don't have permission to access this ticket"
}
```

### 404 Not Found
```json
{
  "error": "NOT_FOUND",
  "message": "Ticket not found"
}
```

### 429 Too Many Requests
```json
{
  "error": "RATE_LIMITED",
  "message": "Too many requests. Try again in 60 seconds"
}
```

### 500 Internal Server Error
```json
{
  "error": "SERVER_ERROR",
  "message": "An error occurred while processing your request",
  "request_id": "REQ-2024021817300001"
}
```

---

## 📊 Data Models

### Ticket
```typescript
{
  id: string,                    // Unique ticket ID
  status: "assigned" | "in-progress" | "resolved" | "on-hold",
  category: string,              // Issue category
  language: string,              // Detected language
  transcription: string,         // Voice transcription
  developer_id: string,          // Assigned developer
  priority: "low" | "medium" | "high" | "urgent",
  created_at: ISO8601,
  updated_at: ISO8601,
  resolved_at?: ISO8601,
  encrypted: {
    algorithm: "AES-256-GCM",
    secure: boolean
  },
  metadata: {
    recording_duration: number,
    audio_quality: number,
    device_info: string
  }
}
```

### Developer
```typescript
{
  id: string,
  name: string,
  title: string,
  avatar: string,
  expertise: string[],
  language: string,
  status: "online" | "offline" | "do-not-disturb",
  response_time: string,
  assigned_tickets: number,
  resolved_tickets: number
}
```

### Message
```typescript
{
  id: string,
  ticket_id: string,
  sender: {
    id: string,
    name: string,
    type: "user" | "developer" | "system"
  },
  text: string,
  encrypted: boolean,
  timestamp: ISO8601
}
```

---

## 🔑 Rate Limiting

- **Authenticated Users:** 100 requests/minute
- **File Upload:** 10 MB max per request
- **Message Rate:** 1 message/second
- **Transcription:** 5 requests/minute

---

## 📬 WebSocket Events

For real-time updates, connect to `/ws`:

```javascript
const ws = new WebSocket('wss://api.voicefix360.com/ws');

// Events
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  switch(data.type) {
    case 'ticket_assigned':
      // New ticket assigned
      break;
    case 'message_received':
      // New message in chat
      break;
    case 'developer_status_changed':
      // Developer online/offline
      break;
  }
};
```

---

## 🧪 Testing

### cURL Examples

**Create Ticket:**
```bash
curl -X POST http://localhost:3000/api/v1/tickets \
  -H "Authorization: Bearer {token}" \
  -F "audio_file=@recording.wav" \
  -F "language=ja" \
  -F "category=Backend"
```

**Send Message:**
```bash
curl -X POST http://localhost:3000/api/v1/tickets/TICKET-xxx/messages \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"text":"Can you check logs?"}'
```

---

## 📖 Code Examples

### JavaScript/Fetch

```javascript
// Create ticket
const response = await fetch('/api/v1/tickets', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData  // Include audio file
});

const ticket = await response.json();
console.log(ticket.id);
```

### Python/Requests

```python
import requests

headers = {'Authorization': f'Bearer {token}'}

# Send message
response = requests.post(
  f'http://localhost:3000/api/v1/tickets/{ticket_id}/messages',
  headers=headers,
  json={'text': 'Can you help?'}
)
```

---

## 🔄 Workflow Integration

### JIRA Integration
```
Resolved VOICEFIX ticket → Auto-create JIRA issue → Link in ticket
```

### Slack Integration
```
New ticket assigned → Send Slack notification to developer → Developer claims ticket
```

### Email Notifications
```
Ticket created → Send email to user with ticket ID → Developer responds → Email notification
```

---

**VOICEFIX 360 API** - Ready for Production Integration
