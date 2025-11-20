const SingleComment = ({ comment }) => (
  <div style={{ border: "1px solid #ccc", padding: "5px", marginBottom: "5px" }}>
    <p>{comment.comment}</p>
    <small>Voto: {comment.rate}</small>
  </div>
)

export default SingleComment
