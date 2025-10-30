
import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

interface BlogPostCardProps {
  post: BlogPost;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ease-in-out h-full flex flex-col">
      <Link to={`/blog/${post.slug}`} className="block">
        <img className="h-48 w-full object-cover" src={post.image} alt={post.title} />
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
            <Link to={`/blog/${post.slug}`} className="block mt-1 text-xl leading-tight font-bold text-gray-900 hover:text-indigo-600">{post.title}</Link>
            <p className="mt-2 text-gray-500">{post.description}</p>
        </div>
        <div className="mt-4 flex items-center">
            <div className="text-sm">
                <p className="text-gray-900 font-semibold">{post.author}</p>
                <p className="text-gray-600">{post.date}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostCard;
