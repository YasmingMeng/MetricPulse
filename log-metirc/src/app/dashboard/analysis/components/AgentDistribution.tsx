/*
 * @Description: 
 * @Date: 2026-12-24 02:29:00
 * @LastEditTime: 2026-12-24 20:06:59
 */

type Props = { fields: [string, number][]; total?: number };

export default function AgentDistribution({ fields, total }: Props) {
  return (
    <div className="mp-card">
      <div className="mp-card-header  text-secondary">
        <h2 className="mp-page-title">Agent 字段分布</h2>
        <p className="mp-card-subtitle text-sm">{total ? total : 0} 条日志记录</p>
      </div>
      <section>
        <div className="flex-col mt-2">
          <div className="flex justify-between items-center">
            <p className="mp-caption">
              标识
            </p>
            <p className="mp-caption">
              数量
            </p>
            <p className="mp-caption">
              占比
            </p>
          </div>
          <hr className="mt-2"/>
          </div>
          <ul className="flex flex-col flex-nowrap place-content-between">
            {fields?.map(([agent, count]) => (
              <li key={agent}>
                <div className="flex justify-between text-primary mt-2">
                  <p className="mp-caption min-w-1/3">
                    {agent}
                  </p>
                  <p className="mp-caption min-w-1/3 text-center">
                    {count}
                  </p>
                  <p className="mp-caption min-w-1/3 text-end">
                    {+((count / (total || 1)) * 100).toFixed(2)}%
                  </p>
                </div>
                <hr className="mt-1 bg-secondary"/>
              </li>
            ))}
          </ul>
      </section>
    </div>
  );
}