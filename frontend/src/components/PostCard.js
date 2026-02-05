'use client';

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../services/api';
import CommentSection from './CommentSection';
import '../styles/PostCard.css';

const PostCard = ({ post, onPostUpdated, onPostDeleted }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [showComments, setShowComments] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [error, setError] = useState('');

  const isOwner = user && post.user._id === user.id;
  const hasLiked = user && post.likes.some(id => id === user.id || id._id === user.id);

  const handleLike = async () => {
    if (isLiking) return;
    
    try {
      setIsLiking(true);
      const response = await postsAPI.like(post._id);
      onPostUpdated(response.data);
    } catch (err) {
      setError('Failed to like post');
    } finally {
      setIsLiking(false);
    }
  };

  const handleEdit = async () => {
    if (!editContent.trim()) {
      setError('Post content cannot be empty');
      return;
    }

    try {
      const response = await postsAPI.update(post._id, { content: editContent.trim() });
      onPostUpdated(response.data);
      setIsEditing(false);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await postsAPI.delete(post._id);
      onPostDeleted(post._id);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete post');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-user">
          <div className="avatar">
            {post.user.username.charAt(0).toUpperCase()}
          </div>
          <div className="post-meta">
            <span className="username">{post.user.username}</span>
            <span className="timestamp">{formatDate(post.createdAt)}</span>
          </div>
        </div>
        
        {isOwner && !isEditing && (
          <div className="post-actions">
            <button 
              onClick={() => setIsEditing(true)} 
              className="btn btn-icon"
              title="Edit"
            >
              Edit
            </button>
            <button 
              onClick={handleDelete} 
              className="btn btn-icon btn-danger"
              title="Delete"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {isEditing ? (
        <div className="post-edit">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            maxLength={1000}
          />
          <div className="edit-actions">
            <button onClick={handleEdit} className="btn btn-primary btn-sm">
              Save
            </button>
            <button 
              onClick={() => {
                setIsEditing(false);
                setEditContent(post.content);
                setError('');
              }} 
              className="btn btn-secondary btn-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="post-content">
            {post.content}
          </div>
          {post.image && (
            <div className="post-image">
              <img src={post.image} alt="Post attachment" />
            </div>
          )}
        </>
      )}

      <div className="post-footer">
        <button 
          onClick={handleLike}
          className={`btn btn-like ${hasLiked ? 'liked' : ''}`}
          disabled={isLiking}
        >
          <span className="like-icon">{hasLiked ? '♥' : '♡'}</span>
          <span>{post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}</span>
        </button>
        
        <button 
          onClick={() => setShowComments(!showComments)}
          className="btn btn-comment"
        >
          <span className="comment-icon">💬</span>
          <span>{post.comments.length} {post.comments.length === 1 ? 'Comment' : 'Comments'}</span>
        </button>
      </div>

      {showComments && (
        <CommentSection
          post={post}
          onPostUpdated={onPostUpdated}
        />
      )}
    </div>
  );
};

export default PostCard;
