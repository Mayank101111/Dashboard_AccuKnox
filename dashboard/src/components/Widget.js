import React from "react";
import { useDispatch } from "react-redux";
import { removeWidget } from "../redux/dashboardSlice";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#3b82f6", "#ef4444", "#facc15", "#22c55e"];

const Widget = ({ category, widget }) => {
  const dispatch = useDispatch();

  // Dummy graph data (you can replace with API data later)
  let data = [];
  if (widget.id === "cloud-accounts") {
    data = [
      { name: "Connected", value: 2 },
      { name: "Not Connected", value: 2 },
    ];
  } else if (widget.id === "cloud-risk") {
    data = [
      { name: "Failed", value: 1058 },
      { name: "Warning", value: 318 },
      { name: "Not Available", value: 28 },
      { name: "Passed", value: 7355 },
    ];
  }

  return (
    <div className="widget">
      <div className="widget-header">
        <h4>{widget.name}</h4>
        <button
          className="remove-btn"
          onClick={() =>
            dispatch(removeWidget({ category, widgetId: widget.id }))
          }
        >
          ✖
        </button>
      </div>

      {/* Agar graph data h to chart render karega */}
      {data.length > 0 ? (
        <PieChart width={250} height={200}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      ) : (
        <p>{widget.text}</p>
      )}
    </div>
  );
};

export default Widget;
