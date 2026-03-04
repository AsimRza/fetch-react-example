import React from "react";
import "./index.css";
import { useMessage } from "../MessageProvider";
const Header = () => {
  const { count, readAllMessages } = useMessage();

  return (
    <header className="header">
      <form className="search">
        <input type="text" placeholder="Search..." />
        <button type="submit">Search</button>
      </form>

      <div className="notifications">
        <span className="notification">🔔</span>
        <span className="notification" onClick={readAllMessages}>
          💬 <span className="count">{count}</span>
        </span>
        <span className="notification">📧</span>
      </div>
    </header>
  );
};

export default Header;
