import "./index.css";

import { useMessage } from "../MessageProvider";
import { Outlet } from "react-router-dom";
import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const Posts = () => {
  const { count, readAllMessages } = useMessage();
  const [formInput, setFormInput] = React.useState("");

  const queryClient = useQueryClient();

  const { mutate, isLoading } = useMutation({
    mutationFn: (data) =>
      axios.post("https://jsonplaceholder.typicode.com/posts", data),
    onSuccess: () => {
      setFormInput("");
      alert("Post created successfully!");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (error) => {
      alert("Failed to create post: " + error.message);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate({
      title: formInput,
      body: "This is a new post",
      userId: 1,
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setFormInput(e.target.value)}
          value={formInput}
          type="text"
          placeholder="Write a post..."
        />
        <button type="submit">{isLoading ? "Posting..." : "Post"}</button>
      </form>
      <Outlet />
      <button onClick={readAllMessages}>
        Read message <span>{count}</span>
      </button>
    </div>
  );
};

export default Posts;
