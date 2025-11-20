import { Component } from 'react'
import { Card } from 'react-bootstrap'
import CommentArea from './CommentArea'

class SingleBook extends Component {
  state = {
    selected: false,
  }

  render() {
    const { book } = this.props

    return (
      <>
        <Card
          onClick={() => this.setState({ selected: !this.state.selected })}
          style={{ border: this.state.selected ? '3px solid red' : 'none' }}
        >
          <Card.Img variant="top" src={book.img} />
          <Card.Body>
            <Card.Title style={{ color: 'black' }}>{book.title}</Card.Title>
          </Card.Body>
        </Card>

        {/* Short-circuit: mostra CommentArea solo se selected è true */}
        {this.state.selected && <CommentArea asin={book.asin} />}
      </>
    )
  }
}

export default SingleBook
