import {Component} from 'react'

import './index.css'

import {v4 as uuidv4} from 'uuid'

import CommentItem from '../CommentItem'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {userName: '', userComment: '', commentCount: 0, commentList: []}

  addComment = event => {
    event.preventDefault()
    const {userName, userComment} = this.state
    if (userName.trim() === '' || userComment.trim() === '') {
      return // don't add empty comments
    }

    const commentDetails = {
      uniqueId: uuidv4(),
      name: userName,
      comment: userComment,
    }
    this.setState(prevState => ({
      commentCount: prevState.commentCount + 1,
      commentList: [...prevState.commentList, commentDetails],
      userName: '',
      userComment: '',
    }))
  }

  updateName = event => {
    console.log(event.target.value)
    this.setState({userName: event.target.value})
  }

  updateComment = event => {
    console.log(event.target.value)
    console.log(`Is this working`)
    this.setState({userComment: event.target.value})
  }

  deleteComment = uniqueId => {
    const {commentList} = this.state
    const filteredCommentList = commentList.filter(
      eachCommentItem => eachCommentItem.uniqueId !== uniqueId,
    )
    this.setState({
      commentList: [...filteredCommentList],
      commentCount: filteredCommentList.length,
    })
  }

  render() {
    const {userName, userComment, commentCount, commentList} = this.state
    return (
      <form className="comment-pg" onClick={this.addComment}>
        <div className="comment-top-section">
          <div className="comment-input-container">
            <h1 className="comment-heading">Comments</h1>
            <p className="comment-description">
              Say something about 4.0 Technology
            </p>
            <input
              type="text"
              placeholder="Your Name"
              className="name-input"
              value={userName}
              onChange={this.updateName}
            />
            <br />
            <textarea
              rows="6"
              placeholder="Your Comment"
              className="comment-input"
              value={userComment}
              onChange={this.updateComment}
            />
            <br />
            <button className="add-comment-btn" type="submit">
              Add Comment
            </button>
          </div>
          <div className="img-comment-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comment-img"
            />
          </div>
        </div>
        <hr className="horizontal-line" />
        <div className="comment-bottom-container">
          <div className="comment-count-section">
            <div className="show-comments">
              <p>{`${commentCount}`}</p>
            </div>
            <p className="comment-desc">Comments</p>
          </div>
          <ul className="comment-list-display">
            {commentList.map(eachComment => (
              <CommentItem
                commentItem={eachComment}
                key={eachComment.uniqueId}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </form>
    )
  }
}

export default Comments
