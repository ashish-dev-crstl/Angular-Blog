
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostBySlug } from '../services/blogService';
import { BlogPost } from '../types';
import { useMetaTags } from '../hooks/useMetaTags';

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (slug) {
      const foundPost = getPostBySlug(slug);
      setPost(foundPost || null);
    }
  }, [slug]);

  // This will run when `post` state is updated
  useMetaTags({
    title: post ? `${post.title} | React SEO Blog` : 'Post Not Found',
    description: post ? post.description : 'The blog post you are looking for could not be found.',
    image: post ? post.image : undefined
  });

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <p className="text-gray-600">Sorry, we couldn't find the post you're looking for.</p>
        <Link to="/" className="mt-6 inline-block px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Go back home</Link>
      </div>
    );
  }

  return (
    <article className="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto">
      <img className="h-96 w-full object-cover" src={post.image} alt={post.title} />
      <div className="p-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">{post.title}</h1>
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <span>By {post.author}</span>
          <span className="mx-2">&bull;</span>
          <span>{post.date}</span>
        </div>
        <div 
          className="prose lg:prose-xl max-w-none text-gray-700"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />
      </div>
    </article>
  );
};

export default BlogDetailPage;
