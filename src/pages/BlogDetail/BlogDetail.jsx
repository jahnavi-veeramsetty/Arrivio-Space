import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogById } from '../../data/blogs';
import { currentUser } from '../../data/user';
import './BlogDetail.css';

const BlogDetail = () => {
  const { id } = useParams();
  const blog = getBlogById(id);
  
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Maria Santos",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
      text: "This is such an insightful article! I've been thinking about community building a lot lately, and this really resonates with my experience.",
      timestamp: "2026-01-29T14:30:00",
      likes: 12
    },
    {
      id: 2,
      author: "James Wilson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      text: "Great points about the importance of authentic connections. I'd love to see a follow-up article about maintaining engagement in larger communities.",
      timestamp: "2026-01-29T16:45:00",
      likes: 8
    }
  ]);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  if (!blog) {
    return (
      <div className="blog-detail-page page">
        <div className="container">
          <div className="not-found">
            <h2>Article not found</h2>
            <p>The article you're looking for doesn't exist.</p>
            <Link to="/blogs" className="btn btn-primary">
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: comments.length + 1,
      author: currentUser.username,
      avatar: currentUser.avatar,
      text: newComment,
      timestamp: new Date().toISOString(),
      likes: 0
    };

    setComments([...comments, comment]);
    setNewComment('');
  };

  const handleLikeComment = (commentId) => {
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        return { ...comment, likes: comment.likes + 1 };
      }
      return comment;
    }));
  };

  return (
    <div className="blog-detail-page page">
      {/* Hero */}
      <div className="blog-hero">
        <img src={blog.image} alt={blog.title} className="blog-hero-image" />
        <div className="blog-hero-overlay"></div>
      </div>

      <div className="container">
        <article className="blog-article">
          <header className="blog-header">
            <div className="blog-tags">
              {blog.tags.map((tag, index) => (
                <span key={index} className="badge">{tag}</span>
              ))}
            </div>
            <h1 className="blog-title">{blog.title}</h1>
            <div className="blog-meta">
              <div className="blog-author">
                <img 
                  src={blog.authorAvatar} 
                  alt={blog.author}
                  className="avatar"
                />
                <div className="author-details">
                  <span className="author-name">{blog.author}</span>
                  <span className="publish-date">{formatDate(blog.date)}</span>
                </div>
              </div>
              <div className="blog-stats">
                <span className="read-time">{blog.readTime}</span>
                <button 
                  className={`like-btn ${isLiked ? 'liked' : ''}`}
                  onClick={() => setIsLiked(!isLiked)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  <span>{isLiked ? blog.likes + 1 : blog.likes}</span>
                </button>
              </div>
            </div>
          </header>

          <div className="blog-content">
            {blog.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={index}>{paragraph.replace('## ', '')}</h2>;
              }
              if (paragraph.startsWith('- ')) {
                const items = paragraph.split('\n').filter(item => item.startsWith('- '));
                return (
                  <ul key={index}>
                    {items.map((item, i) => (
                      <li key={i}>{item.replace('- ', '')}</li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.match(/^\d+\./)) {
                const items = paragraph.split('\n').filter(item => item.match(/^\d+\./));
                return (
                  <ol key={index}>
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
                    ))}
                  </ol>
                );
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>

          <div className="blog-share">
            <span>Share this article:</span>
            <div className="share-buttons">
              <button className="share-btn" aria-label="Share on Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </button>
              <button className="share-btn" aria-label="Share on LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </button>
              <button className="share-btn" aria-label="Copy link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
              </button>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <section className="comments-section">
          <h2 className="comments-title">
            Comments ({comments.length})
          </h2>

          <form className="comment-form" onSubmit={handleSubmitComment}>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.username}
              className="avatar"
            />
            <div className="comment-input-wrapper">
              <textarea
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="3"
              />
              <button type="submit" className="btn btn-primary">
                Post Comment
              </button>
            </div>
          </form>

          <div className="comments-list">
            {comments.map(comment => (
              <div key={comment.id} className="comment">
                <img 
                  src={comment.avatar} 
                  alt={comment.author}
                  className="avatar"
                />
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-date">{formatDate(comment.timestamp)}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                  <button 
                    className="comment-like-btn"
                    onClick={() => handleLikeComment(comment.id)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                    </svg>
                    <span>{comment.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogDetail;
