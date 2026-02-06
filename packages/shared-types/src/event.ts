export interface Event {
    id: string;
    timestamp: Date;
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    metadata?: Record<string, unknown>;
}

export interface EventLog {
    events: Event[];
    totalCount: number;
}
