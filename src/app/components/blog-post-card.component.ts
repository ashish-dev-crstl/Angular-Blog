import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogPost } from '../types';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-post-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="post" class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ease-in-out h-full flex flex-col">
      <a [routerLink]="['/blog', post.slug]" class="block">
        <img class="h-48 w-full object-cover" [src]="post.image" [alt]="post.title">
      </a>
      <div class="p-6 flex flex-col flex-grow">
        <div class="flex-grow">
          <a [routerLink]="['/blog', post.slug]" class="block mt-1 text-xl leading-tight font-bold text-gray-900 hover:text-indigo-600">{{ post.title }}</a>
          <p class="mt-2 text-gray-500">{{ post.description }}</p>
        </div>
        <div class="mt-4 flex items-center">
          <div class="text-sm">
            <p class="text-gray-900 font-semibold">{{ post.author }}</p>
            <p class="text-gray-600">{{ post.date }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class BlogPostCardComponent {
  @Input() post!: BlogPost;
}
