import React from "react";
import { useParams, Link } from "react-router-dom";
import "./index.css";
import { ROUTES_LINK } from "../../consts";
import axios from "axios";

const PostDetails = () => {
  const [post, setPost] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const params = useParams();

  console.log(params);

  React.useEffect(() => {
    setLoading(true);
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
      .then((resp) => setPost(resp.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="post-details-page">
        <p>Loading...</p>
      </div>
    );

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
