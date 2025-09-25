import React from "react";

const Sidebar = ({ menu, onSelect }) => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">KaruṇāChaun</h2>
      <ul>
        {menu.map((item, index) => (
          <li key={index} onClick={() => onSelect(item.page)}>
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
