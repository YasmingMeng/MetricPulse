/*
 * @Description: 
 * @Date: 2026-12-23 00:12:38
 * @LastEditTime: 2026-12-23 00:13:38
 */
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // TODO 1: 获取 FormData
    const formData = await request.formData();
    const csvFile = formData.get("csv") as File;

    // TODO 2: 获取后端地址
    const coreUrl = process.env.METRICPULSE_CORE_URL;
    if (!coreUrl) {
      throw new Error("METRICPULSE_CORE_URL 环境变量未设置");
    }

    // TODO 3: 使用 fetch 调用 FastAPI
    // /api/v1/analysis/csv
    const response = await fetch(`${coreUrl}/api/v1/analysis/csv`, {
      method: "POST",
      headers: {
        "Content-Type": "multipart/form-data",
      },
      body: formData,
    });

    // TODO 4: 获取响应 JSON
    const data = await response.json();

    // TODO 5: 返回数据，并保留后端状态码
    return NextResponse.json(data, { status: response.status });

  } catch (error) {
    return NextResponse.json(
      { detail: "分析服务暂时不可用" },
      { status: 502 }
    );
  }
}