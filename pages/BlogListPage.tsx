
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../services/blogService';
import { BlogPost } from '../types';
import { useMetaTags } from '../hooks/useMetaTags';

const BlogListPage: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useMetaTags({
    title: 'All Blogs | React SEO Blog',
    description: 'Browse our complete collection of articles on web development and SEO.',
    image: 'https://picsum.photos/seed/blogs/1200/630'
  });

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">All Blog Posts</h1>
      <ul className="space-y-4">
        {posts.map(post => (
          <li key={post.id} className="border-b border-gray-200 pb-4">
            <Link to={`/blog/${post.slug}`} className="group">
              <h2 className="text-2xl font-semibold text-gray-800 group-hover:text-indigo-600 transition duration-150">{post.title}</h2>
              <p className="text-gray-500 mt-1">{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogListPage;
