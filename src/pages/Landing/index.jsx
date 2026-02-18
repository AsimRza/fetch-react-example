import Header from "./Header";
import Posts from "./Posts";
import Message from "./Message";
import "./index.css";

const Landing = () => {
  return (
    <div className="container">
      <Header />

      <main className="main-list">
        <Posts />
        <Message />
      </main>
    </div>
  );
};

export default Landing;
