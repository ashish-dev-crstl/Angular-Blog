import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
      <div class="prose lg:prose-xl max-w-none text-gray-600">
        <p>
          Welcome to NgBlog SEO, a project dedicated to exploring the intersection of modern Angular development and Search Engine Optimization. Our goal is to provide clear, actionable content for developers looking to build high-performance, search-friendly web applications.
        </p>
        <p>
          This application is built with Angular 17, TypeScript, and Tailwind CSS. It showcases how to implement features like Server-Side Rendering with Angular Universal and dynamic meta tag management, which are crucial for ensuring your content is discoverable and shareable on the web.
        </p>
        <p>
          We believe that a great user experience and excellent SEO can go hand-in-hand. Follow along with our posts to learn the latest techniques and best practices.
        </p>
      </div>
    </div>
  `,
})
export class AboutComponent implements OnInit {
  constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit(): void {
    this.titleService.setTitle('About Us | NgBlog SEO');
    this.metaService.updateTag({ name: 'description', content: 'Learn more about the team behind the NgBlog and our mission.' });
    this.metaService.updateTag({ property: 'og:title', content: 'About Us | NgBlog SEO' });
    this.metaService.updateTag({ property: 'og:description', content: 'Learn more about the team behind the NgBlog and our mission.' });
  }
}
