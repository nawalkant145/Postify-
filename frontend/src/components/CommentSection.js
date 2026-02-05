'use client';

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../services/api';
import '../styles/CommentSection.css';

const CommentSection = ({ post, onPostUpdated }) => {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleAddComment = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) {
      setError('Please enter a comment');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      const response = await postsAPI.addComment(post._id, { text: newComment.trim() });
      onPostUpdated(response.data);
      setNewComment('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      const response = await postsAPI.deleteComment(post._id, commentId);
      onPostUpdated(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete comment');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="comment-section">
      {error && <div className="alert alert-error alert-sm">{error}</div>}
      
      <form onSubmit={handleAddComment} className="comment-form">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
          disabled={isSubmitting}
          maxLength={500}
        />
        <button 
          type="submit" 
          className="btn btn-primary btn-sm"
          disabled={isSubmitting || !newComment.trim()}
        >
          {isSubmitting ? '...' : 'Post'}
        </button>
      </form>

      <div className="comments-list">
        {post.comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        ) : (
          post.comments.map(comment => (
            <div key={comment._id} className="comment">
              <div className="comment-avatar">
                {comment.user.username.charAt(0).toUpperCase()}
              </div>
              <div className="comment-body">
                <div className="comment-header">
                  <span className="comment-username">{comment.user.username}</span>
                  <span className="comment-time">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
              {user && (comment.user._id === user.id || comment.user === user.id) && (
                <button 
                  onClick={() => handleDeleteComment(comment._id)}
                  className="btn btn-icon btn-danger btn-xs"
                  title="Delete comment"
                >
                  ×
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
