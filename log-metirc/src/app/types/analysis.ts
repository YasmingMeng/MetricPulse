export interface AnalysisResponse {
  total_rows: number;
  missing_counts: Record<string, number>;
  agent_counts: Record<string, number>;
}

export interface FormAnalysisResponse {
  file_name: string | null;
  chunk_size: number;
  analysis_data: AnalysisResponse;
  report_id: string | null;
}

export interface AnalysisConfigResponse {
  chunk_size: number;
}