import "./index.css";

import { useMessage } from "../MessageProvider";
import { Outlet } from "react-router-dom";

const Posts = () => {
  const { count, readAllMessages } = useMessage();
  return (
    <div>
      <form>
        <input type="text" placeholder="Write a post..." />
        <button type="submit">Post</button>
      </form>
      <Outlet />
      <button onClick={readAllMessages}>
        Read message <span>{count}</span>
      </button>
    </div>
  );
};

export default Posts;
