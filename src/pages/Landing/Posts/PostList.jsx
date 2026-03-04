import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";

const PostList = () => {
  const {
    data: posts,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: () =>
      axios
        .get("https://jsonplaceholder.typicode.com/posts")
        .then((resp) => resp.data),
    gcTime: 5 * 60 * 1000,
  });

  return (
    <>
      <div className="post-list">
        {isLoading && <p>Loading...</p>}
        {isError && <p style={{ color: "red" }}>{error.message}</p>}
        {posts?.map((post) => (
          <article key={post.id}>
            <h2>
              <Link to={`/posts/${post.id}`}>
                {post.title.length > 10
                  ? post.title.slice(0, 10) + "..."
                  : post.title}
              </Link>
            </h2>
            <p>{post.body.slice(0, 20)}....</p>
          </article>
        ))}
      </div>
    </>
  );
};

export default PostList;
