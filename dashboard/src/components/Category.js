import React, { useState } from "react";
import Widget from "./Widget";
import AddWidgetModal from "./AddWidgetModal";

const Category = ({ name, widgets }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="category">
      <h3>{name}</h3>
      <div className="widgets">
        {widgets.length > 0 ? (
          widgets.map((widget) => (
            <Widget key={widget.id} category={name} widget={widget} />
          ))
        ) : (
          <p className="no-data">No Graph data available!</p>
        )}
      </div>
      <button className="add-btn" onClick={() => setOpen(true)}>+ Add Widget</button>
      {open && <AddWidgetModal category={name} close={() => setOpen(false)} />}
    </div>
  );
};

export default Category;
