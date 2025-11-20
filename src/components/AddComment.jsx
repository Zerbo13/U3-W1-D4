import { Component } from 'react'

class AddComment extends Component {
  state = {
    comment: '',
    rate: 1,
  }

  sendComment() {
    const newComment = {
      comment: this.state.comment,
      rate: this.state.rate,
      elementId: this.props.asin,
    }

    fetch('https://striveschool-api.herokuapp.com/api/comments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTFmMmVlODIzZTc0MDAwMTVmN2ZlMDIiLCJpYXQiOjE3NjM2NTEzMDQsImV4cCI6MTc2NDg2MDkwNH0.K50degNpN05qsH5QSCUUzNscyS1JBMNXELWEq2FeZ_M',
      },
      body: JSON.stringify(newComment),
    })
      .then((res) => {
        if (res.ok) {
          this.setState({ comment: '', rate: 1 })
          this.props.onCommentAdded()
        } else {
          console.log('Errore nell\'invio del commento')
        }
      })
      .catch((err) => console.log(err))
  }

  render() {
    return (
      <div style={{ marginTop: '10px' }}>
        <textarea
          placeholder="Scrivi la tua recensione..."
          value={this.state.comment}
          onChange={(e) => this.setState({ comment: e.target.value })}
          style={{ width: '100%', height: '60px', marginBottom: '5px' }}
        />

        <select
          value={this.state.rate}
          onChange={(e) => this.setState({ rate: e.target.value })}
          style={{ marginBottom: '5px' }}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <button
          onClick={() => this.sendComment()}
          style={{ display: 'block', width: '100%' }}
        >
          Invia Commento
        </button>
      </div>
    )
  }
}

export default AddComment

