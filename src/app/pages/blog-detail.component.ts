import { Component, OnInit, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { Subscription } from 'rxjs';

import { BlogPost } from '../types';
import { BlogService } from '../blog.service';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="post; else notFound">
      <article class="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto">
        <img class="h-96 w-full object-cover" [src]="post.image" [alt]="post.title">
        <div class="p-8">
          <h1 class="text-4xl font-extrabold text-gray-900 mb-3">{{ post.title }}</h1>
          <div class="flex items-center text-sm text-gray-500 mb-6">
            <span>By {{ post.author }}</span>
            <span class="mx-2">&bull;</span>
            <span>{{ post.date }}</span>
          </div>
          <div class="prose lg:prose-xl max-w-none text-gray-700" [innerHTML]="post.content"></div>
        </div>
      </article>
    </div>
    <ng-template #notFound>
      <div class="text-center py-20">
        <h1 class="text-4xl font-bold mb-4">Post Not Found</h1>
        <p class="text-gray-600">Sorry, we couldn't find the post you're looking for.</p>
        <a routerLink="/" class="mt-6 inline-block px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Go back home</a>
      </div>
    </ng-template>
  `,
})
export class BlogDetailComponent implements OnInit, OnDestroy {
  post: BlogPost | undefined;
  private routeSub: Subscription | undefined;

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    private titleService: Title,
    private metaService: Meta,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.post = this.blogService.getPostBySlug(slug);
        this.updateMetaTags();
      }
    });
  }

  ngOnDestroy(): void {
    if(this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  private updateMetaTags(): void {
    if (this.post) {
      const { title, description, image } = this.post;
      this.titleService.setTitle(`${title} | NgBlog SEO`);
      
      this.metaService.updateTag({ name: 'description', content: description });
      
      this.metaService.updateTag({ property: 'og:title', content: title });
      this.metaService.updateTag({ property: 'og:description', content: description });
      this.metaService.updateTag({ property: 'og:image', content: image });
      this.metaService.updateTag({ property: 'og:type', content: 'article' });
      
      // OG URL should be the full, absolute URL.
      if (isPlatformBrowser(this.platformId)) {
        this.metaService.updateTag({ property: 'og:url', content: window.location.href });
      }

    } else {
      this.titleService.setTitle('Post Not Found | NgBlog SEO');
      this.metaService.updateTag({ name: 'description', content: 'The blog post you are looking for could not be found.' });
    }
  }
}
