# Failure Prevention System - API Endpoints

## Base URL
`http://localhost:3000/api`

## Available Endpoints

### 🔍 Health Check
- **GET** `/api/health` - System health status

---

### 📊 Events
- **GET** `/api/events` - Get all events (supports query params: `?severity=high&resolved=false`)
- **GET** `/api/events/:id` - Get event by ID
- **POST** `/api/events` - Create new event
- **PUT** `/api/events/:id/resolve` - Mark event as resolved

**Example Event:**
```json
{
  "id": "evt_1",
  "timestamp": "2026-02-02T08:30:00Z",
  "type": "system_error",
  "severity": "high",
  "source": "api-gateway",
  "description": "Database connection timeout",
  "metadata": { "timeout_ms": 5000, "retries": 3 },
  "resolved": false
}
```

---

### ⚠️ Risks
- **GET** `/api/risks` - Get all risks (supports query params: `?status=assessed&category=technical`)
- **GET** `/api/risks/:id` - Get risk by ID
- **POST** `/api/risks` - Create new risk
- **PUT** `/api/risks/:id` - Update risk
- **DELETE** `/api/risks/:id` - Delete risk

**Example Risk:**
```json
{
  "id": "risk_1",
  "name": "Database Single Point of Failure",
  "description": "No database replication configured",
  "probability": 0.3,
  "impact": 9,
  "category": "technical",
  "status": "assessed"
}
```

---

### 🚨 Incidents
- **GET** `/api/incidents` - Get all incidents (supports query params: `?status=open&severity=critical`)
- **GET** `/api/incidents/:id` - Get incident by ID
- **POST** `/api/incidents` - Create new incident
- **PUT** `/api/incidents/:id` - Update incident
- **PUT** `/api/incidents/:id/resolve` - Resolve incident with root cause and resolution

**Example Incident:**
```json
{
  "id": "inc_1",
  "title": "API Gateway Outage",
  "severity": "critical",
  "status": "investigating",
  "priority": "urgent",
  "affectedSystems": ["api-gateway", "auth-service"],
  "detectedAt": "2026-02-02T08:30:00Z"
}
```

---

### 🛡️ Mitigation Strategies
- **GET** `/api/mitigation-strategies` - Get all strategies (supports query param: `?riskId=risk_1`)
- **GET** `/api/mitigation-strategies/:id` - Get strategy by ID
- **POST** `/api/mitigation-strategies` - Create new strategy
- **PUT** `/api/mitigation-strategies/:id` - Update strategy

**Example Strategy:**
```json
{
  "id": "mit_1",
  "name": "Implement Master-Slave Replication",
  "type": "preventive",
  "effectiveness": 0.85,
  "status": "approved",
  "cost": 15000,
  "riskId": "risk_1"
}
```

---

### 🔔 Alerts
- **GET** `/api/alerts` - Get all alerts (supports query param: `?acknowledged=false`)
- **GET** `/api/alerts/:id` - Get alert by ID
- **POST** `/api/alerts` - Create new alert
- **PUT** `/api/alerts/:id/acknowledge` - Acknowledge alert

**Example Alert:**
```json
{
  "id": "alert_1",
  "title": "Critical System Failure",
  "message": "API Gateway has stopped responding",
  "type": "critical",
  "acknowledged": false
}
```

---

### 📈 Dashboard
- **GET** `/api/dashboard/stats` - Get comprehensive statistics
  - Events by severity
  - Risks by status
  - Incidents metrics (MTTR, open, resolved)
  - Alerts summary
  - System health

- **GET** `/api/dashboard/timeline?days=7` - Get timeline data for charts
  - Daily events, incidents, and alerts counts
  - Configurable timeframe (default: 7 days)

---

## Testing Endpoints

### Using curl (Windows PowerShell):
```powershell
# Health check
curl http://localhost:3000/api/health

# Get all events
curl http://localhost:3000/api/events

# Get dashboard stats
curl http://localhost:3000/api/dashboard/stats

# Create a new risk
curl -X POST http://localhost:3000/api/risks -H "Content-Type: application/json" -d '{\"name\":\"Test Risk\",\"probability\":0.5,\"impact\":7,\"category\":\"technical\"}'
```

### Using browser:
Simply navigate to:
- http://localhost:3000/api/health
- http://localhost:3000/api/events
- http://localhost:3000/api/risks
- http://localhost:3000/api/dashboard/stats

---

## Response Format

All list endpoints return paginated data:
```json
{
  "data": [...],
  "total": 10,
  "page": 1,
  "pageSize": 10
}
```

All create/update endpoints return the created/updated object with timestamps.
