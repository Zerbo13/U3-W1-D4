import SingleComment from "./SingleComment"

const CommentsLists = ({ comments }) => (
  <div>
    {comments.map(c => (
      <SingleComment key={c._id} comment={c} />
    ))}
  </div>
)

export default CommentsLists
