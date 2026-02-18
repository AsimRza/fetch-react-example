import React from "react";

import Landing from "./pages/Landing";
import Footer from "./Footer";
import { MessageProvider } from "./pages/Landing/MessageProvider";

function App() {
  return (
    <>
      <MessageProvider>
        <Landing />
      </MessageProvider>
      <Footer />
    </>
  );
}

export default App;
