import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";

const PostList = () => {
  const [posts, setPosts] = React.useState([]);

  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((resp) => setPosts(resp.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="post-list">
      {loading && <p>Loading...</p>}
      {posts.map((post) => (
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
  );
};

export default PostList;
