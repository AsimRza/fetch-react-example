import React from "react";
import FetchModal from "./FetchModal";

function FetchContent() {
  const [isLoading, setLoading] = React.useState(false);
  const [posts, setPosts] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [postId, setPostId] = React.useState(null);

  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
      })
      .catch((er) => {
        setError("Xeta bas verdi");
      })
      .finally(() => setLoading(false));
  }, []);

  if (isLoading) {
    return <p style={{ color: "orange" }}> Loading...</p>;
  }
  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }
  if (!posts || (posts && !posts.length)) {
    return <p style={{ color: "red" }}>Posts is empty</p>;
  }

  return (
    <>
      <ul>
        {posts.map((p) => (
          <li
            key={p.id}
            style={{
              cursor: "pointer",
            }}
            onClick={() => {
              setPostId(p.id);
              setIsOpen(true);
            }}
          >
            {p.title} - {p.id}
          </li>
        ))}
      </ul>

      <FetchModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        postId={postId}
      />
    </>
  );
}

export default FetchContent;
