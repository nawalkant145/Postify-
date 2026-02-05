'use client';

import React, { useState, useRef } from 'react';
import { postsAPI, uploadAPI } from '../services/api';
import '../styles/PostForm.css';

const PostForm = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Please select a valid image file (JPEG, PNG, GIF, or WebP)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    try {
      setIsUploading(true);
      setError('');
      
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      
      // Convert to base64 for storage
      const result = await uploadAPI.uploadImage(file);
      setImage(result.url);
    } catch (err) {
      setError('Failed to process image');
      setImagePreview(null);
      setImage(null);
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Please write something to post');
      return;
    }

    if (content.length > 1000) {
      setError('Post cannot exceed 1000 characters');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      const response = await postsAPI.create({ 
        content: content.trim(),
        image: image
      });
      setContent('');
      setImage(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      onPostCreated(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="post-form-container">
      <h2>Create Post</h2>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="post-form">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          rows={4}
          disabled={isSubmitting}
          maxLength={1000}
        />

        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" />
            <button 
              type="button" 
              className="remove-image-btn"
              onClick={removeImage}
              disabled={isSubmitting}
            >
              X
            </button>
          </div>
        )}

        <div className="post-form-footer">
          <div className="post-form-actions">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageSelect}
              accept="image/jpeg,image/png,image/gif,image/webp"
              style={{ display: 'none' }}
              disabled={isSubmitting || isUploading}
            />
            <button
              type="button"
              className="btn btn-icon photo-btn"
              onClick={() => fileInputRef.current?.click()}
              disabled={isSubmitting || isUploading}
              title="Add Photo"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <span>Photo</span>
            </button>
            <span className="char-count">{content.length}/1000</span>
          </div>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isSubmitting || isUploading || !content.trim()}
          >
            {isSubmitting ? 'Posting...' : isUploading ? 'Uploading...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
