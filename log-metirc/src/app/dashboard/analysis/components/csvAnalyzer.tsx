"use client";

import { useRef, useState } from "react";
import { CheckCircleIcon, TableCellsIcon } from "@heroicons/react/24/outline";
import { analyzeCsv } from "@/app/services/analysis_service";
import AgentDistribution from "./AgentDistribution";
import type { FormAnalysisResponse } from "@/app/types/analysis";
import AnalysisSummary from "./AnalysisSummary";

export default function CsvAnalyzer() {
  const input = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<FormAnalysisResponse | null>(null);
  const [error, setError] = useState("");
  const [chunkSize, setChunkSize] = useState("500");
  const [isExport, setIsExport] = useState(false);

  async function handleAnalyze() {
    if (!file || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      setResult(await analyzeCsv(file, Number(chunkSize), isExport));
    } catch (err) {
      setError(err instanceof Error ? err.message : "分析失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="mp-page-title text-[clamp(24px,4cqi,32px)]">CSV 数据分析</h1>
          <p className="mp-caption mt-1">Agent 日志统计与数据质量检测</p>
        </div>
        <div role="status">
          {result && (
            <span className="flex items-center gap-1 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
              <CheckCircleIcon className="size-4" />分析完成
            </span>
          )}
          {loading && <span className="mp-caption">正在分析…</span>}
        </div>
      </header>

      <form className="mp-card" onSubmit={(event) => {
        event.preventDefault();
        handleAnalyze();
      }}>
        <div className="flex flex-wrap items-center gap-3 border-b border-border pb-5">
          <span className="grid size-12 place-items-center rounded-lg bg-primary-light text-primary">
            <TableCellsIcon className="size-6" strokeWidth={2} />
          </span>
          <div className="min-w-32 flex-1">
            <p className="truncate font-semibold" title={file?.name}>{file?.name ?? "未选择文件"}</p>
            <p className="mp-caption mt-1">CSV 文件 · 分块大小 {chunkSize || "—"}</p>
          </div>
          <input ref={input} hidden type="file" accept=".csv,text/csv"
            onChange={(event) => {
              const selected = event.target.files?.[0];
              if (!selected) return;
              setFile(selected);
              setResult(null);
              setError("");
              event.target.value = "";
            }} />
          <button type="button" className="mp-btn-secondary px-3" disabled={loading}
            onClick={() => input.current?.click()}>
            {file ? "更换文件" : "选择文件"}
          </button>
        </div>
        <fieldset disabled={loading} className="mt-5 grid items-end gap-3 @lg:grid-cols-[1fr_1fr_auto]">
          <label className="mp-caption grid gap-1">
            分块大小
            <input className="mp-input h-11 w-full" type="number" required min={1} max={10000}
              value={chunkSize} onChange={(event) => {
                setChunkSize(event.target.value);
                setResult(null);
                setError("");
              }} />
          </label>
          <label className="mp-caption grid gap-1">
            报告导出
            <select className="mp-input h-11 w-full" value={String(isExport)}
              onChange={(event) => {
                setIsExport(event.target.value === "true");
                setResult(null);
                setError("");
              }}>
              <option value="false">关闭</option>
              <option value="true">开启</option>
            </select>
          </label>
          <button className="mp-btn-primary h-11" disabled={!file || loading}>
            {loading ? "分析中…" : "开始分析"}
          </button>
        </fieldset>
        {error && <p role="alert" className="mp-alert-error mt-3">{error}</p>}
        {result?.report_id && <p className="mp-caption mt-3 break-all">报告 ID · {result.report_id}</p>}
      </form>

      <AnalysisSummary data={result?.analysis_data} />
    </div>
  );
}
