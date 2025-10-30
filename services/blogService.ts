
import { BlogPost } from '../types';

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "angular-seo-guide",
    title: "Mastering SEO in Modern Web Apps",
    description: "A step-by-step guide to improving SEO in single-page applications.",
    image: "https://picsum.photos/seed/react-seo/1200/630",
    author: "Jane Doe",
    date: "2023-10-26",
    content: `
      <p class="mb-4">Search Engine Optimization (SEO) is crucial for the visibility of any website. For Single Page Applications (SPAs) built with frameworks like React, there are unique challenges and solutions.</p>
      <h3 class="text-2xl font-bold my-4">Understanding the Challenge</h3>
      <p class="mb-4">Traditionally, search engine crawlers analyzed the static HTML of a page. SPAs, however, often have a minimal initial HTML payload and render content dynamically using JavaScript. This can make it difficult for crawlers to index the content correctly.</p>
      <h3 class="text-2xl font-bold my-4">Key Strategies for SPA SEO</h3>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li><strong>Server-Side Rendering (SSR):</strong> Render the initial state of your app on the server. This sends a fully-rendered HTML page to the browser, which is perfect for SEO crawlers.</li>
        <li><strong>Static Site Generation (SSG):</strong> Pre-render all pages at build time. This is great for content that doesn't change often, like a blog.</li>
        <li><strong>Dynamic Rendering:</strong> Serve a server-rendered version to crawlers and a client-rendered version to users.</li>
        <li><strong>Rich Meta Tags:</strong> Use libraries or hooks to dynamically update title and meta tags based on the current page content. This is essential for social sharing previews.</li>
      </ul>
      <p>By implementing these techniques, you can ensure your modern web application is both user-friendly and search engine-friendly.</p>
    `
  },
  {
    id: 2,
    slug: "ssr-vercel-deploy",
    title: "Deploying SSR Apps on Vercel",
    description: "Learn how to easily deploy your Server-Side Rendered application to Vercel.",
    image: "https://picsum.photos/seed/vercel-ssr/1200/630",
    author: "John Smith",
    date: "2023-11-15",
    content: `
      <p class="mb-4">Vercel has become a go-to platform for deploying modern web applications, especially those built with frameworks like Next.js that support Server-Side Rendering (SSR) out of the box.</p>
      <h3 class="text-2xl font-bold my-4">Why Vercel for SSR?</h3>
      <p class="mb-4">Vercel is built by the creators of Next.js and offers a seamless deployment experience. It automatically handles the complexities of SSR, serverless functions, and global CDN distribution.</p>
      <h3 class="text-2xl font-bold my-4">Deployment Steps</h3>
      <ol class="list-decimal list-inside space-y-2 mb-4">
        <li><strong>Push to Git:</strong> Connect your Vercel project to a GitHub, GitLab, or Bitbucket repository.</li>
        <li><strong>Automatic Builds:</strong> Vercel automatically detects your framework (like Next.js) and configures the build settings.</li>
        <li><strong>Deploy:</strong> Every push to your main branch triggers a production deployment. Pushes to other branches create preview deployments.</li>
      </ol>
      <p>With zero configuration, Vercel's platform makes deploying and scaling SSR applications incredibly simple, allowing developers to focus on building features rather than managing infrastructure.</p>
    `
  },
  {
    id: 3,
    slug: "tailwind-for-design-systems",
    title: "Building a Design System with Tailwind CSS",
    description: "How to leverage Tailwind CSS to create a consistent and scalable design system for your projects.",
    image: "https://picsum.photos/seed/tailwind-ds/1200/630",
    author: "Alex Johnson",
    date: "2023-12-05",
    content: `
      <p class="mb-4">Tailwind CSS is a utility-first CSS framework that provides low-level building blocks, making it an excellent choice for building custom design systems.</p>
      <h3 class="text-2xl font-bold my-4">The Utility-First Advantage</h3>
      <p class="mb-4">Instead of pre-styled components like in Bootstrap, Tailwind provides utility classes like <code class="bg-gray-200 p-1 rounded">flex</code>, <code class="bg-gray-200 p-1 rounded">pt-4</code>, and <code class="bg-gray-200 p-1 rounded">text-center</code>. This approach prevents you from having to override existing styles and makes it easier to build truly custom designs.</p>
      <h3 class="text-2xl font-bold my-4">Configuration is Key</h3>
      <p class="mb-4">The <code class="bg-gray-200 p-1 rounded">tailwind.config.js</code> file is the heart of your design system. Here you can define your color palette, spacing scale, fonts, and breakpoints, ensuring consistency across your entire application.</p>
      <p>By combining Tailwind's utilities with your custom configuration, you can build a robust, maintainable, and highly flexible design system that scales with your project's needs.</p>
    `
  }
];

export const getPosts = (): BlogPost[] => {
  return BLOG_POSTS;
};

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return BLOG_POSTS.find(p => p.slug === slug);
};
