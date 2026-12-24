/*
 * @Description: 
 * @Date: 2026-12-23 02:19:22
 * @LastEditTime: 2026-12-23 23:47:53
 */
import type { FormAnalysisResponse, AnalysisConfigResponse } from "@/app/types/analysis";
import { request } from "@/lib/http";



export async function analyzeCsv(
  csvFile: File,
  chunkSize: number = 500,
  isExport: boolean = false,
): Promise<FormAnalysisResponse> {
  const formData = new FormData();
  formData.append("file", csvFile);
  formData.append("chunk_size", chunkSize.toString());
  formData.append("export", isExport.toString());
  return request<FormAnalysisResponse>("/api/core/analysis/csv", {
    method: "POST",
    body: formData,
  });
}

export async function getAnalysisConfig(
  chunkSize: number = 500,
): Promise<AnalysisConfigResponse> {
  return request<AnalysisConfigResponse>(`/api/core/analysis/config?chunk_size=${chunkSize}`, {
    method: "GET",
  });
}