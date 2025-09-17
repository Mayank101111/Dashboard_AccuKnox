import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addWidget } from "../redux/dashboardSlice";

const AddWidgetModal = ({ category, close }) => {
  const dispatch = useDispatch();
  const allWidgets = useSelector((state) => state.dashboard.allWidgets);
  const [search, setSearch] = useState("");

  const filtered = allWidgets.filter((w) =>
    w.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (widget) => {
    dispatch(addWidget({ category, widget }));
    close();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h4>Add Widget</h4>
        <input
          type="text"
          placeholder="Search widget..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <ul>
          {filtered.map((w) => (
            <li key={w.id}>
              <button onClick={() => handleAdd(w)}>{w.name}</button>
            </li>
          ))}
        </ul>
        <button className="close-btn" onClick={close}>Cancel</button>
      </div>
    </div>
  );
};

export default AddWidgetModal;
