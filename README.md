# NgBlog SEO - Angular 17 SSR Application

This is a blog application built with Angular 17, focusing on performance, SEO, and easy deployment, powered by Angular Universal for Server-Side Rendering (SSR) and styled with Tailwind CSS.

## ⚙️ Tech Stack

- **Angular 17**: Latest stable version with standalone components.
- **Angular Universal**: For Server-Side Rendering (SSR).
- **TypeScript**: For type-safe code.
- **Tailwind CSS**: For utility-first styling.
- **Vercel**: For deployment.

## ✨ Features

- **Dynamic SEO**: Each page and blog post has unique `title` and `meta` tags (including Open Graph) for optimal social sharing and search engine crawling.
- **Server-Side Rendering**: Content is rendered on the server, improving initial load time and SEO.
- **Responsive Design**: Fully responsive layout that works on all devices.
- **Static Content Pre-rendering**: Pages like Home and About can be pre-rendered for even faster delivery.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.13.0 or later)
- Angular CLI (`npm install -g @angular/cli`)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd ng-blog-seo
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Development

To run the application in development mode with client-side rendering:

```bash
npm run start
```

Navigate to `http://localhost:4200/`.

### Running with SSR (Locally)

To build and run the application with Server-Side Rendering, simulating a production environment:

```bash
# This command builds the app for both client and server, then starts the Node.js server.
npm run dev:ssr
```

Navigate to `http://localhost:4000/`.

## 🚀 Deployment to Vercel

This project is configured for a seamless deployment to Vercel.

1.  **Push to a Git Repository**: Create a new repository on GitHub, GitLab, or Bitbucket and push your code.

2.  **Import Project on Vercel**:
    - Sign up or log in to your [Vercel](https://vercel.com) account.
    - Click "Add New... -> Project".
    - Import the Git repository you just created.

3.  **Configure and Deploy**:
    - Vercel should automatically detect that this is an Angular project.
    - It will use the `vercel.json` file for the correct build and output settings.
    - No additional configuration is needed. Click "Deploy".

Vercel will build the application, configure the serverless function for SSR, and deploy it to their global CDN. You will get a URL for your live site.
