/*
 * @Description: 
 * @Date: 2026-12-24 02:28:51
 * @LastEditTime: 2026-12-24 20:27:57
 */
import { CircleStackIcon, CpuChipIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import type { AnalysisResponse } from "@/app/types/analysis";
import MetricCard from "./MetricCard";
import MissingFields from "./MissingFields";
import AgentDistribution from "./AgentDistribution";

export default function AnalysisSummary({ data }: { data?: AnalysisResponse }) {
  const fields = Object.entries(data?.missing_counts ?? {}).sort((a, b) => b[1] - a[1]);
  const agents = Object.entries(data?.agent_counts ?? {}).sort((a, b) => b[1] - a[1]);
  return (
    <>
      <div className="grid gap-3 @lg:grid-cols-3">
        <MetricCard icon={<CircleStackIcon className="size-5 text-primary" />}
          title="日志总记录数" value={data?.total_rows} caption="Rows" />
        <MetricCard icon={<CpuChipIcon className="size-5 text-violet-500" />}
          title="Agent 字段去重数" value={data && Object.keys(data.agent_counts).length} caption="Unique values" />
        <MetricCard icon={<ExclamationTriangleIcon className="size-5 text-warning" />}
          title="缺失值总数" value={data && fields.reduce((sum, [, count]) => sum + count, 0)} caption="Missing cells" />
      </div>
      <MissingFields fields={fields} total={data?.total_rows} />      
      <AgentDistribution fields={agents} total={data?.total_rows} />
    </>
  );
}
