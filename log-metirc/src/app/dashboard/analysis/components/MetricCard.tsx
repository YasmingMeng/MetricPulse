import type { ReactNode } from "react";

type MetricProps = {
  icon: ReactNode;
  title: string;
  value?: number;
  caption: string;
};

export default function MetricCard({ icon, title, value, caption }: MetricProps) {
  return (
    <article className="mp-card flex min-w-0 flex-col gap-2">
      {icon}
      <h2 className="mp-caption">{title}</h2>
      <strong className="break-all text-4xl font-semibold tabular-nums">
        {value?.toLocaleString() ?? "—"}
      </strong>
      <p className="mp-caption">{caption}</p>
    </article>
  );
}
