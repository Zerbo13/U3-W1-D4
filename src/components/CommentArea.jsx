import { Component } from 'react'
import CommentsList from './CommentsList'
import AddComment from './AddComment' // import del nuovo componente

class CommentArea extends Component {
  state = {
    comments: [],
  }

  componentDidMount() {
    this.getComments()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.getComments()
    }
  }

  getComments() {
    fetch("https://striveschool-api.herokuapp.com/api/comments/" + this.props.asin, {
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTFmMmVlODIzZTc0MDAwMTVmN2ZlMDIiLCJpYXQiOjE3NjM2NTEzMDQsImV4cCI6MTc2NDg2MDkwNH0.K50degNpN05qsH5QSCUUzNscyS1JBMNXELWEq2FeZ_M",
      },
    })
      .then((res) => res.json())
      .then((comments) => this.setState({ comments }))
      .catch((err) => console.log(err))
  }

  render() {
    return (
      <div style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
        <h5>Recensioni</h5>
        <CommentsList comments={this.state.comments} />
        
        {/* Aggiungo il form per inserire nuovi commenti */}
        <AddComment
          asin={this.props.asin}
          onCommentAdded={() => this.getComments()} // aggiorna i commenti dopo il POST
        />
      </div>
    )
  }
}

export default CommentArea
