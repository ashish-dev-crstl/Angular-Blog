import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { BlogPost } from '../types';
import { BlogService } from '../blog.service';
import { BlogPostCardComponent } from '../components/blog-post-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, BlogPostCardComponent],
  template: `
    <div class="space-y-8">
      <div class="text-center">
        <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          <span class="block">Welcome to</span>
          <span class="block text-indigo-600">Our Angular Blog</span>
        </h1>
        <p class="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          Insights and tutorials on modern web development, SEO, and deployment strategies with Angular.
        </p>
      </div>

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <app-blog-post-card *ngFor="let post of posts" [post]="post"></app-blog-post-card>
      </div>
    </div>
  `,
})
export class HomeComponent implements OnInit {
  posts: BlogPost[] = [];

  constructor(
    private blogService: BlogService,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    this.posts = this.blogService.getPosts();
    this.titleService.setTitle('NgBlog SEO | Home');
    this.metaService.updateTag({ name: 'description', content: 'Welcome to our blog. Discover articles on Angular, web development, SEO, and more.' });
    this.metaService.updateTag({ property: 'og:title', content: 'NgBlog SEO | Home' });
    this.metaService.updateTag({ property: 'og:description', content: 'Welcome to our blog. Discover articles on Angular, web development, SEO, and more.' });
  }
}
