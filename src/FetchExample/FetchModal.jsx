import React from "react";
import { Modal } from "../components/Modal";

const FetchModal = ({ isOpen, onClose, postId }) => {
  const [post, setPost] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    setPost(null);
    if (isOpen && postId) {
      setLoading(true);
      fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then((r) => r.json())
        .then((data) => {
          setPost(data);
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, postId]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div>
        {loading && <p color={{ color: "orange" }}>Loading...</p>}
        {post && (
          <>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </>
        )}
        {!loading && !post && <p style={{ color: "red" }}>Post not found</p>}
      </div>
    </Modal>
  );
};

export default FetchModal;
