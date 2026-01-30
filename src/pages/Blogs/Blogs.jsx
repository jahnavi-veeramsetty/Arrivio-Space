import React, { useState } from 'react';
import { BlogCard } from '../../components';
import { blogs } from '../../data/blogs';
import './Blogs.css';

const Blogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

  // Get unique tags
  const allTags = [...new Set(blogs.flatMap(blog => blog.tags))];
  const tags = ['all', ...allTags];

  // Filter blogs
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'all' || blog.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="blogs-page page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Community Blog</h1>
          <p className="page-subtitle">
            Insights, stories, and perspectives from our community members
          </p>
        </div>

        <div className="blogs-filters">
          <div className="search-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
            />
          </div>

          <div className="tag-filters">
            {tags.map(tag => (
              <button
                key={tag}
                className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                {tag === 'all' ? 'All Topics' : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Featured post */}
        {filteredBlogs.length > 0 && selectedTag === 'all' && searchTerm === '' && (
          <article className="featured-blog">
            <div className="featured-image">
              <img src={filteredBlogs[0].image} alt={filteredBlogs[0].title} />
            </div>
            <div className="featured-content">
              <div className="featured-tags">
                {filteredBlogs[0].tags.map((tag, index) => (
                  <span key={index} className="badge">{tag}</span>
                ))}
              </div>
              <h2 className="featured-title">
                <a href={`/blogs/${filteredBlogs[0].id}`}>{filteredBlogs[0].title}</a>
              </h2>
              <p className="featured-excerpt">{filteredBlogs[0].excerpt}</p>
              <div className="featured-footer">
                <div className="featured-author">
                  <img 
                    src={filteredBlogs[0].authorAvatar} 
                    alt={filteredBlogs[0].author}
                    className="avatar avatar-sm"
                  />
                  <span>{filteredBlogs[0].author}</span>
                </div>
                <span className="featured-meta">{filteredBlogs[0].readTime}</span>
              </div>
            </div>
          </article>
        )}

        <div className="blogs-grid">
          {filteredBlogs.slice(selectedTag === 'all' && searchTerm === '' ? 1 : 0).map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="no-results">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <h3>No articles found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
