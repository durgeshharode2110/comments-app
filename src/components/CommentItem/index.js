import {Component} from 'react'

import './index.css'

import {formatDistanceToNow} from 'date-fns'

class CommentItem extends Component {
  state = {isLike: false}

  applyLike = () => {
    this.setState(prevState => ({isLike: !prevState.isLike}))
  }

  getLikeBtnUrl = () => {
    const {isLike} = this.state
    const likeUrl = isLike
      ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
    return likeUrl
  }

  onclickDelete = () => {
    const {commentItem, deleteComment} = this.props
    const {uniqueId} = commentItem
    deleteComment(uniqueId)
  }

  render() {
    const {commentItem} = this.props
    const {isLike} = this.state
    const {name, uniqueId, comment} = commentItem
    const initialLetter = name[0]
    const likeBtnUrl = this.getLikeBtnUrl()

    return (
      <li className="comment-item">
        <div className="show-username-comment-section">
          <div className="show-user-initial">{`${initialLetter}`}</div>
          <div className="username-usercomment">
            <span className="username">{`${name}`}</span>
            <span className="time">{`${formatDistanceToNow(new Date())}`}</span>
            <p className="user-comment">{`${comment}`}</p>
          </div>
        </div>
        <div className="like-delete-btn-section">
          <div className="like-container">
            <img src={likeBtnUrl} alt="like" className="logo" />
            <button
              className={isLike ? 'apply-like' : 'like'}
              onClick={this.applyLike}
            >
              Like
            </button>
          </div>
          <button
            className="delete-btn"
            onClick={this.onclickDelete}
            data-testid="delete"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png "
              alt="delete"
              className="logo"
            />
          </button>
        </div>
        <hr />
      </li>
    )
  }
}

export default CommentItem
