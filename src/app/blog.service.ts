import { Injectable } from '@angular/core';
import { BlogPost } from './types';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private BLOG_POSTS: BlogPost[] = [
    {
      id: 1,
      slug: "angular-seo-guide",
      title: "Mastering SEO in Angular",
      description: "A step-by-step guide to improving SEO in Angular apps.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      author: "Jane Doe",
      date: "2023-10-26",
      content: `
        <p class="mb-4">Search Engine Optimization (SEO) is crucial for the visibility of any website. For Single Page Applications (SPAs) built with frameworks like Angular, Server-Side Rendering (SSR) is a powerful solution.</p>
        <h3 class="text-2xl font-bold my-4">Understanding the Challenge</h3>
        <p class="mb-4">Traditionally, search engine crawlers analyzed the static HTML of a page. SPAs often have a minimal initial HTML payload and render content dynamically using JavaScript. This can make it difficult for crawlers to index the content correctly.</p>
        <h3 class="text-2xl font-bold my-4">Key Strategies for Angular SEO</h3>
        <ul class="list-disc list-inside space-y-2 mb-4">
          <li><strong>Angular Universal (SSR):</strong> Renders the application on the server, sending fully-formed HTML to the browser. This is ideal for crawlers and improves perceived performance.</li>
          <li><strong>Title and Meta Services:</strong> Angular's built-in services allow you to dynamically update the page title and meta tags for each route, ensuring accurate content previews on social media.</li>
          <li><strong>Structured Data:</strong> Use JSON-LD to provide structured data about your content, helping search engines understand its context.</li>
        </ul>
        <p>By leveraging Angular Universal and managing meta tags effectively, you can build applications that are both highly interactive and perfectly optimized for search engines.</p>
      `
    },
    {
      id: 2,
      slug: "ssr-vercel-deploy",
      title: "Deploy Angular SSR on Vercel",
      description: "Learn how to deploy your Angular Universal app to Vercel easily.",
      image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      author: "John Smith",
      date: "2023-11-15",
      content: `
        <p class="mb-4">Vercel is a fantastic platform for deploying modern web applications, and it fully supports Angular with Server-Side Rendering (SSR).</p>
        <h3 class="text-2xl font-bold my-4">Why Vercel for Angular SSR?</h3>
        <p class="mb-4">Vercel simplifies the deployment process by providing zero-configuration deployments, automatic SSL, and a global CDN. Its serverless architecture is a perfect match for Angular Universal's output.</p>
        <h3 class="text-2xl font-bold my-4">Deployment Steps</h3>
        <ol class="list-decimal list-inside space-y-2 mb-4">
          <li><strong>Push to Git:</strong> Connect your Vercel project to a GitHub, GitLab, or Bitbucket repository.</li>
          {/* FIX: Replaced backticks with code tags to avoid potential parsing issues that may have led to the 'vercel' property error. */}
          <li><strong>Configure <code class="bg-gray-200 p-1 rounded">vercel.json</code>:</strong> Create a <code class="bg-gray-200 p-1 rounded">vercel.json</code> file to tell Vercel how to build the app and where the serverless function is located.</li>
          <li><strong>Deploy:</strong> Every push to your main branch triggers a production deployment. Vercel handles the entire build process automatically.</li>
        </ol>
        <p>With a simple configuration, you can have a globally distributed, high-performance Angular SSR application running in minutes.</p>
      `
    },
    {
      id: 3,
      slug: "tailwind-for-design-systems",
      title: "Building a Design System with Tailwind CSS",
      description: "How to leverage Tailwind CSS to create a consistent and scalable design system.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      author: "Alex Johnson",
      date: "2023-12-05",
      content: `
        <p class="mb-4">Tailwind CSS is a utility-first CSS framework that is an excellent choice for building custom design systems in Angular projects.</p>
        <h3 class="text-2xl font-bold my-4">The Utility-First Advantage</h3>
        <p class="mb-4">Instead of pre-styled components, Tailwind provides low-level utility classes. This makes it easy to build custom designs without fighting against framework styles.</p>
        <h3 class="text-2xl font-bold my-4">Configuration is Key</h3>
        <p class="mb-4">The <code class="bg-gray-200 p-1 rounded">tailwind.config.js</code> file is where you define your design tokens—colors, spacing, fonts, etc. This ensures brand consistency across your entire application.</p>
        <p>By using <code class="bg-gray-200 p-1 rounded">@apply</code> in your component stylesheets, you can create component classes from utilities, keeping your HTML clean while maintaining the power of Tailwind.</p>
      `
    }
  ];

  getPosts(): BlogPost[] {
    return this.BLOG_POSTS;
  }

  getPostBySlug(slug: string): BlogPost | undefined {
    return this.BLOG_POSTS.find(p => p.slug === slug);
  }
}
