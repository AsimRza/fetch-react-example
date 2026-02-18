import React from "react";
import "./index.css";
import PostList from "./PostList";
import { useMessage } from "../MessageProvider";

const Posts = () => {
  const { count, readAllMessages } = useMessage();
  return (
    <div>
      <form>
        <input type="text" placeholder="Write a post..." />
        <button type="submit">Post</button>
      </form>

      <PostList />

      <button onClick={readAllMessages}>
        Read message <span>{count}</span>
      </button>
    </div>
  );
};

export default Posts;
