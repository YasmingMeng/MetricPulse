/*
 * @Description: 
 * @Date: 2026-12-24 02:28:35
 * @LastEditTime: 2026-12-24 20:23:56
 */
type Props = { fields: [string, number][]; total?: number };

export default function MissingFields({ fields, total }: Props) {
  return (
    <section className="mp-card">
      <h2 className="mp-page-title">字段质量分析</h2>
      <p className="mp-caption mt-2">各字段缺失记录数及缺失率</p>
      {fields.length === 0 && (
        <p className="mp-caption py-8 text-center">
          {total === undefined ? "选择 CSV 文件并开始分析后，这里将显示各字段的缺失情况。" : "暂无字段缺失数据"}
        </p>
      )}
      <ul className="mt-3 space-y-3 text-sm">
        {fields.map(([name, count]) => {
          const rate = total ? (count / total) * 100 : 0;
          return (
            <li key={name}>
              <div className="mb-1.5 flex items-center gap-3 tabular-nums">
                <span className="mr-auto break-all">{name}</span>
                <span className="shrink-0">{count} / {total}</span>
                <span className="w-14 shrink-0 text-right text-warning">{+rate.toFixed(2)}%</span>
              </div>
              <progress aria-label={name + " 缺失率"} max={100} value={rate} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
