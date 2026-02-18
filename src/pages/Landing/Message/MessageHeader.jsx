import { useMessage } from "../MessageProvider";

const MessageHeader = () => {
  const { count, readAllMessages } = useMessage();
  return (
    <div className="message-header">
      <h2>
        Contacts <span>(5)</span>
      </h2>
      <div className="message-actions">
        <div>
          Unread messages <span className="unread-count">{count}</span>&nbsp;
          <button onClick={readAllMessages}>Mark all as read</button>
        </div>
      </div>
    </div>
  );
};

export default MessageHeader;
