import React from "react";
import { useSelector } from "react-redux";
import Category from "./Category";

const Dashboard = () => {
  const categories = useSelector((state) => state.dashboard.categories);

  return (
    <div className="dashboard">
      {Object.keys(categories).map((cat) => (
        <Category key={cat} name={cat} widgets={categories[cat]} />
      ))}
    </div>
  );
};

export default Dashboard;
