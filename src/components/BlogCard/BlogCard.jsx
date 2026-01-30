import React from 'react';
import { Link } from 'react-router-dom';
import './BlogCard.css';

const BlogCard = ({ blog }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <article className="blog-card card">
      <div className="blog-card-image">
        <img src={blog.image} alt={blog.title} />
      </div>
      <div className="blog-card-content">
        <div className="blog-tags">
          {blog.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="badge">{tag}</span>
          ))}
        </div>
        <h3 className="blog-card-title">
          <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
        </h3>
        <p className="blog-card-excerpt">{blog.excerpt}</p>
        <div className="blog-card-footer">
          <div className="blog-author">
            <img 
              src={blog.authorAvatar} 
              alt={blog.author} 
              className="avatar avatar-sm"
            />
            <div className="author-info">
              <span className="author-name">{blog.author}</span>
              <span className="blog-date">{formatDate(blog.date)}</span>
            </div>
          </div>
          <div className="blog-meta">
            <span className="read-time">{blog.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
