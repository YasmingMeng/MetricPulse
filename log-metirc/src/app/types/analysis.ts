export interface FormAnalysisResponse {
    file_name: string;
    total_rows: number;
    missing_counts: Record<string, number>;
    agent_counts: Record<string, number>;
    report_id: string;
}

export interface AnalysisConfigResponse {
    config: Record<string, string>;
}