import { memo } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const TasksCharts = ({ completedCount, activeCount }) => {
  const data = [
    { name: "Completed Tasks", value: completedCount },
    { name: "Active Tasks", value: activeCount },
  ];

  const COLORS = ["var(--primary-color)", "var(--secondary-color)"];

  return (
    <section className="tasks-chart">
      <h3>Tasks Overview</h3>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </section>
  );
};

export default memo(TasksCharts);
