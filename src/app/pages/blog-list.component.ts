import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { BlogPost } from '../types';
import { BlogService } from '../blog.service';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
      <h1 class="text-4xl font-bold text-gray-900 mb-6">All Blog Posts</h1>
      <ul class="space-y-4">
        <li *ngFor="let post of posts" class="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
          <a [routerLink]="['/blog', post.slug]" class="group">
            <h2 class="text-2xl font-semibold text-gray-800 group-hover:text-indigo-600 transition duration-150">{{ post.title }}</h2>
            <p class="text-gray-500 mt-1">{{ post.description }}</p>
          </a>
        </li>
      </ul>
    </div>
  `,
})
export class BlogListComponent implements OnInit {
  posts: BlogPost[] = [];

  constructor(
    private blogService: BlogService,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    this.posts = this.blogService.getPosts();
    this.titleService.setTitle('All Blogs | NgBlog SEO');
    this.metaService.updateTag({ name: 'description', content: 'Browse our complete collection of articles on Angular, web development, and SEO.' });
    this.metaService.updateTag({ property: 'og:title', content: 'All Blogs | NgBlog SEO' });
    this.metaService.updateTag({ property: 'og:description', content: 'Browse our complete collection of articles on Angular, web development, and SEO.' });
  }
}
