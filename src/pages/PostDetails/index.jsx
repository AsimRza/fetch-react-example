import React from "react";
import { useParams, Link } from "react-router-dom";
import "./index.css";
import { ROUTES_LINK } from "../../consts";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const PostDetails = () => {
  const params = useParams();

  const {
    data: post,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["postDetails", params.id],
    queryFn: () =>
      axios
        .get(`https://jsonplaceholder.typicode.com/posts/${params.id}`) //senan
        .then((resp) => resp.data),
  });

  if (isLoading)
    return (
      <div className="post-details-page">
        <p>Loading...</p>
      </div>
    );

  if (isError) {
    return (
      <div className="post-details-page">
        <p
          style={{
            color: "red",
          }}
        >
          {error.message}
        </p>
      </div>
    );
  }

  if (!post)
    return (
      <div className="post-details-page">
        <p style={{ color: "red" }}>Post not found</p>
      </div>
    );

  return (
    <div className="post-details-page">
      <h1>Post Details</h1>

      <div className="post-card">
        <h2 className="post-title">{post.title}</h2>
        <p className="post-body">{post.body}</p>
        <p className="post-user">
          <strong>Author ID:</strong> {post.userId}
        </p>
        <p className="post-id">
          <strong>Post ID:</strong> {post.id}
        </p>
      </div>

      <Link to={ROUTES_LINK.HOME} className="back-link">
        &larr; Back to home
      </Link>
    </div>
  );
};

export default PostDetails;
