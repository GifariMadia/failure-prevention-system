export interface Risk {
    id: string;
    name: string;
    probability: number;
    impact: number;
    category: string;
    mitigationStrategy?: string;
    status: 'identified' | 'assessed' | 'mitigated' | 'accepted';
}

export interface RiskAssessment {
    risks: Risk[];
    overallRiskLevel: 'low' | 'medium' | 'high' | 'critical';
}
