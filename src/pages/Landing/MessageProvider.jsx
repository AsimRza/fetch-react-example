import React from "react";

const MessageContent = React.createContext();

export const MessageProvider = ({ children }) => {
  const [count, setCount] = React.useState(3);

  const readAllMessages = () => {
    setCount(0);
  };

  return (
    <MessageContent.Provider value={{ count, readAllMessages }}>
      {children}
      <h1>I am crazy developer!</h1>
    </MessageContent.Provider>
  );
};

export const useMessage = () => React.useContext(MessageContent);
