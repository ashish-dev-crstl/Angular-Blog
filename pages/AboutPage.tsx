
import React from 'react';
import { useMetaTags } from '../hooks/useMetaTags';

const AboutPage: React.FC = () => {

  useMetaTags({
    title: 'About Us | React SEO Blog',
    description: 'Learn more about the team behind the React SEO Blog and our mission.',
    image: 'https://picsum.photos/seed/about/1200/630'
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
      <div className="prose lg:prose-xl max-w-none text-gray-600">
        <p>
          Welcome to the React SEO Blog, a project dedicated to exploring the intersection of modern JavaScript frameworks and Search Engine Optimization. Our goal is to provide clear, actionable content for developers looking to build high-performance, search-friendly web applications.
        </p>
        <p>
          This demonstration app is built with React, TypeScript, and Tailwind CSS. It showcases how to implement features like dynamic routing and client-side meta tag management, which are crucial for ensuring your content is discoverable and shareable on the web.
        </p>
        <p>
          We believe that a great user experience and excellent SEO can go hand-in-hand. Follow along with our posts to learn the latest techniques and best practices.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
