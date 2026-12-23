/*
 * @Description: 
 * @Date: 2026-12-23 00:12:38
 * @LastEditTime: 2026-12-23 19:36:44
 */
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const csvFile = formData.get("csv") as File;
    const response = await fetch(`/api/v1/analysis/csv`, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { detail: "分析服务暂时不可用" },
      { status: 502 }
    );
  }
}
