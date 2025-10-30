
import React, { useEffect, useState } from 'react';
import { getPosts } from '../services/blogService';
import { BlogPost } from '../types';
import BlogPostCard from '../components/BlogPostCard';
import { useMetaTags } from '../hooks/useMetaTags';

const HomePage: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useMetaTags({
    title: 'React SEO Blog | Home',
    description: 'Welcome to our blog. Discover the latest articles on web development, SEO, and more.',
    image: 'https://picsum.photos/seed/homepage/1200/630'
  });
  
  useEffect(() => {
    setPosts(getPosts());
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          <span className="block">Welcome to</span>
          <span className="block text-indigo-600">Our Tech Blog</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          Insights and tutorials on modern web development, SEO, and deployment strategies.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map(post => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
