import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#5938CC",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export const PieChartComponent = ({
  data,
  height = 300,
  showLegend = false,
  legendPosition = "bottom",
}) => {
  // Debug logging
  console.log("PieChart data:", data);

  // Check if data exists and has values
  const hasData =
    data && data.length > 0 && data.some((item) => item.value > 0);

  if (!hasData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <div className="text-4xl mb-2">📊</div>
          <p>No rating data available</p>
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.color || COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          }}
          formatter={(value, name) => [value, "Users"]}
        />
        {showLegend && (
          <Legend
            layout={
              legendPosition === "left" || legendPosition === "right"
                ? "vertical"
                : "horizontal"
            }
            align={
              legendPosition === "left"
                ? "left"
                : legendPosition === "right"
                ? "right"
                : "center"
            }
            verticalAlign={
              legendPosition === "left" || legendPosition === "right"
                ? "middle"
                : "bottom"
            }
          />
        )}
      </PieChart>
    </ResponsiveContainer>
  );
};
