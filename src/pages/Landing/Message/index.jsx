import React from "react";
import "./index.css";
import MessageHeader from "./MessageHeader";

const Message = () => {
  return (
    <aside className="message-panel">
      <MessageHeader />
      <ul className="contact-list">
        <li className="contact-item online">
          <div className="avatar">👤</div>
          <span className="contact-name">John Doe</span>
        </li>
        <li className="contact-item online">
          <div className="avatar">👤</div>
          <span className="contact-name">Jane Smith</span>
        </li>
        <li className="contact-item">
          <div className="avatar">👤</div>
          <span className="contact-name">Bob Johnson</span>
        </li>
        <li className="contact-item online">
          <div className="avatar">👤</div>
          <span className="contact-name">Alice Brown</span>
        </li>
        <li className="contact-item">
          <div className="avatar">👤</div>
          <span className="contact-name">Charlie Wilson</span>
        </li>
      </ul>
    </aside>
  );
};

export default Message;
