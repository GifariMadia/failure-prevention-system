import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  // Health endpoint (accessible at /health)
  @Get('health')
  health() {
    return { status: 'ok' };
  }

  // ==================== Events Endpoints ====================
  @Get('api/events')
  getAllEvents(@Query('severity') severity?: string, @Query('resolved') resolved?: string) {
    return {
      data: [
        {
          id: 'evt_1',
          timestamp: '2026-02-02T08:30:00Z',
          type: 'system_error',
          severity: 'high',
          source: 'api-gateway',
          description: 'Database connection timeout',
          metadata: { timeout_ms: 5000, retries: 3 },
          resolved: false,
          resolvedAt: null,
          incidentId: 'inc_1',
        },
        {
          id: 'evt_2',
          timestamp: '2026-02-02T07:15:00Z',
          type: 'performance_degradation',
          severity: 'medium',
          source: 'cache-service',
          description: 'Cache hit rate below threshold',
          metadata: { hit_rate: 0.65, threshold: 0.80 },
          resolved: true,
          resolvedAt: '2026-02-02T07:45:00Z',
          incidentId: null,
        },
      ],
      total: 2,
      page: 1,
      pageSize: 10,
    };
  }

  @Get('api/events/:id')
  getEventById(@Param('id') id: string) {
    return {
      id,
      timestamp: '2026-02-02T08:30:00Z',
      type: 'system_error',
      severity: 'high',
      source: 'api-gateway',
      description: 'Database connection timeout',
      metadata: { timeout_ms: 5000, retries: 3 },
      resolved: false,
      resolvedAt: null,
      incidentId: 'inc_1',
    };
  }

  @Post('api/events')
  createEvent(@Body() eventData: any) {
    return {
      id: 'evt_' + Date.now(),
      ...eventData,
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
  }

  @Put('api/events/:id/resolve')
  resolveEvent(@Param('id') id: string) {
    return {
      id,
      resolved: true,
      resolvedAt: new Date().toISOString(),
    };
  }

  // ==================== Risks Endpoints ====================
  @Get('api/risks')
  getAllRisks(@Query('status') status?: string, @Query('category') category?: string) {
    return {
      data: [
        {
          id: 'risk_1',
          name: 'Database Single Point of Failure',
          description: 'No database replication configured',
          probability: 0.3,
          impact: 9,
          category: 'technical',
          status: 'assessed',
          createdAt: '2026-01-15T10:00:00Z',
        },
        {
          id: 'risk_2',
          name: 'Insufficient API Rate Limiting',
          description: 'API endpoints vulnerable to DoS attacks',
          probability: 0.6,
          impact: 7,
          category: 'security',
          status: 'mitigated',
          createdAt: '2026-01-20T14:30:00Z',
        },
        {
          id: 'risk_3',
          name: 'Lack of Automated Backups',
          description: 'Manual backup process prone to human error',
          probability: 0.4,
          impact: 8,
          category: 'operational',
          status: 'identified',
          createdAt: '2026-02-01T09:00:00Z',
        },
      ],
      total: 3,
    };
  }

  @Get('api/risks/:id')
  getRiskById(@Param('id') id: string) {
    return {
      id,
      name: 'Database Single Point of Failure',
      description: 'No database replication configured',
      probability: 0.3,
      impact: 9,
      category: 'technical',
      status: 'assessed',
      riskScore: 2.7, // probability * impact
      mitigationStrategies: [
        { id: 'mit_1', name: 'Implement Master-Slave Replication', status: 'proposed' },
      ],
      incidents: [],
      createdAt: '2026-01-15T10:00:00Z',
    };
  }

  @Post('api/risks')
  createRisk(@Body() riskData: any) {
    return {
      id: 'risk_' + Date.now(),
      ...riskData,
      status: 'identified',
      createdAt: new Date().toISOString(),
    };
  }

  @Put('api/risks/:id')
  updateRisk(@Param('id') id: string, @Body() riskData: any) {
    return {
      id,
      ...riskData,
      updatedAt: new Date().toISOString(),
    };
  }

  @Delete('api/risks/:id')
  deleteRisk(@Param('id') id: string) {
    return {
      message: 'Risk deleted successfully',
      id,
    };
  }

  // ==================== Incidents Endpoints ====================
  @Get('api/incidents')
  getAllIncidents(@Query('status') status?: string, @Query('severity') severity?: string) {
    return {
      data: [
        {
          id: 'inc_1',
          title: 'API Gateway Outage',
          description: 'Complete service disruption due to gateway failure',
          severity: 'critical',
          status: 'investigating',
          priority: 'urgent',
          affectedSystems: ['api-gateway', 'auth-service', 'payment-service'],
          rootCause: null,
          resolution: null,
          detectedAt: '2026-02-02T08:30:00Z',
          resolvedAt: null,
          riskId: 'risk_1',
        },
        {
          id: 'inc_2',
          title: 'Cache Performance Degradation',
          description: 'Redis cache experiencing high latency',
          severity: 'medium',
          status: 'resolved',
          priority: 'high',
          affectedSystems: ['cache-service'],
          rootCause: 'Memory fragmentation in Redis instance',
          resolution: 'Restarted Redis with optimized memory configuration',
          detectedAt: '2026-02-02T07:15:00Z',
          resolvedAt: '2026-02-02T07:45:00Z',
          riskId: null,
        },
      ],
      total: 2,
      open: 1,
      resolved: 1,
    };
  }

  @Get('api/incidents/:id')
  getIncidentById(@Param('id') id: string) {
    return {
      id,
      title: 'API Gateway Outage',
      description: 'Complete service disruption due to gateway failure',
      severity: 'critical',
      status: 'investigating',
      priority: 'urgent',
      affectedSystems: ['api-gateway', 'auth-service', 'payment-service'],
      rootCause: null,
      resolution: null,
      detectedAt: '2026-02-02T08:30:00Z',
      resolvedAt: null,
      events: [
        { id: 'evt_1', type: 'system_error', severity: 'high' },
      ],
      alerts: [
        { id: 'alert_1', type: 'critical', acknowledged: true },
      ],
      riskId: 'risk_1',
    };
  }

  @Post('api/incidents')
  createIncident(@Body() incidentData: any) {
    return {
      id: 'inc_' + Date.now(),
      ...incidentData,
      status: 'open',
      detectedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
  }

  @Put('api/incidents/:id')
  updateIncident(@Param('id') id: string, @Body() incidentData: any) {
    return {
      id,
      ...incidentData,
      updatedAt: new Date().toISOString(),
    };
  }

  @Put('api/incidents/:id/resolve')
  resolveIncident(@Param('id') id: string, @Body() resolution: any) {
    return {
      id,
      status: 'resolved',
      resolution: resolution.resolution,
      rootCause: resolution.rootCause,
      resolvedAt: new Date().toISOString(),
    };
  }

  // ==================== Mitigation Strategies Endpoints ====================
  @Get('api/mitigation-strategies')
  getAllStrategies(@Query('riskId') riskId?: string) {
    return {
      data: [
        {
          id: 'mit_1',
          name: 'Implement Master-Slave Replication',
          description: 'Set up PostgreSQL replication with automatic failover',
          type: 'preventive',
          implementation: 'Use Patroni for HA PostgreSQL cluster management',
          effectiveness: 0.85,
          status: 'approved',
          cost: 15000,
          riskId: 'risk_1',
        },
        {
          id: 'mit_2',
          name: 'Deploy Rate Limiting Middleware',
          description: 'Implement token bucket algorithm for API rate limiting',
          type: 'preventive',
          implementation: 'Use Redis-backed rate limiter with configurable thresholds',
          effectiveness: 0.9,
          status: 'implemented',
          cost: 5000,
          riskId: 'risk_2',
        },
        {
          id: 'mit_3',
          name: 'Implement Monitoring Alerts',
          description: 'Set up real-time monitoring for system anomalies',
          type: 'detective',
          implementation: 'Configure Prometheus + Grafana with PagerDuty integration',
          effectiveness: 0.75,
          status: 'tested',
          cost: 8000,
          riskId: 'risk_1',
        },
      ],
      total: 3,
    };
  }

  @Get('api/mitigation-strategies/:id')
  getStrategyById(@Param('id') id: string) {
    return {
      id,
      name: 'Implement Master-Slave Replication',
      description: 'Set up PostgreSQL replication with automatic failover',
      type: 'preventive',
      implementation: 'Use Patroni for HA PostgreSQL cluster management',
      effectiveness: 0.85,
      status: 'approved',
      cost: 15000,
      riskId: 'risk_1',
      risk: {
        id: 'risk_1',
        name: 'Database Single Point of Failure',
      },
    };
  }

  @Post('api/mitigation-strategies')
  createStrategy(@Body() strategyData: any) {
    return {
      id: 'mit_' + Date.now(),
      ...strategyData,
      status: 'proposed',
      createdAt: new Date().toISOString(),
    };
  }

  @Put('api/mitigation-strategies/:id')
  updateStrategy(@Param('id') id: string, @Body() strategyData: any) {
    return {
      id,
      ...strategyData,
      updatedAt: new Date().toISOString(),
    };
  }

  // ==================== Alerts Endpoints ====================
  @Get('api/alerts')
  getAllAlerts(@Query('acknowledged') acknowledged?: string) {
    return {
      data: [
        {
          id: 'alert_1',
          title: 'Critical System Failure',
          message: 'API Gateway has stopped responding',
          type: 'critical',
          acknowledged: true,
          acknowledgedAt: '2026-02-02T08:35:00Z',
          acknowledgedBy: 'admin@example.com',
          incidentId: 'inc_1',
          createdAt: '2026-02-02T08:30:00Z',
        },
        {
          id: 'alert_2',
          title: 'High Memory Usage',
          message: 'Server memory usage exceeded 85%',
          type: 'warning',
          acknowledged: false,
          acknowledgedAt: null,
          acknowledgedBy: null,
          incidentId: null,
          createdAt: '2026-02-02T09:00:00Z',
        },
      ],
      total: 2,
      unacknowledged: 1,
    };
  }

  @Get('api/alerts/:id')
  getAlertById(@Param('id') id: string) {
    return {
      id,
      title: 'Critical System Failure',
      message: 'API Gateway has stopped responding',
      type: 'critical',
      acknowledged: true,
      acknowledgedAt: '2026-02-02T08:35:00Z',
      acknowledgedBy: 'admin@example.com',
      incidentId: 'inc_1',
      createdAt: '2026-02-02T08:30:00Z',
    };
  }

  @Post('api/alerts')
  createAlert(@Body() alertData: any) {
    return {
      id: 'alert_' + Date.now(),
      ...alertData,
      acknowledged: false,
      createdAt: new Date().toISOString(),
    };
  }

  @Put('api/alerts/:id/acknowledge')
  acknowledgeAlert(@Param('id') id: string, @Body() data: any) {
    return {
      id,
      acknowledged: true,
      acknowledgedAt: new Date().toISOString(),
      acknowledgedBy: data.acknowledgedBy,
    };
  }

  // ==================== Dashboard Statistics ====================
  @Get('api/dashboard/stats')
  getDashboardStats() {
    return {
      events: {
        total: 156,
        unresolved: 23,
        last24h: 45,
        bySeverity: {
          critical: 3,
          high: 12,
          medium: 18,
          low: 123,
        },
      },
      risks: {
        total: 28,
        byStatus: {
          identified: 8,
          assessed: 12,
          mitigated: 6,
          accepted: 2,
        },
        highRisk: 5, // probability * impact > 5
      },
      incidents: {
        total: 42,
        open: 8,
        investigating: 3,
        resolved: 28,
        closed: 3,
        mttr: 145, // mean time to resolve (minutes)
      },
      alerts: {
        total: 89,
        unacknowledged: 12,
        bySeverity: {
          critical: 2,
          warning: 7,
          info: 3,
        },
      },
      systemHealth: {
        status: 'degraded',
        uptime: 99.2,
        activeIncidents: 8,
      },
    };
  }

  @Get('api/dashboard/timeline')
  getTimeline(@Query('days') days: string = '7') {
    const data: Array<{ date: string; events: number; incidents: number; alerts: number }> = [];
    const numDays = parseInt(days);

    for (let i = numDays - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      data.push({
        date: date.toISOString().split('T')[0],
        events: Math.floor(Math.random() * 30) + 10,
        incidents: Math.floor(Math.random() * 5) + 1,
        alerts: Math.floor(Math.random() * 15) + 5,
      });
    }

    return { data };
  }
}
