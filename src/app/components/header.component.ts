import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <a routerLink="/" class="flex-shrink-0">
              <span class="text-2xl font-bold text-indigo-600">NgBlog</span>
            </a>
          </div>
          <div class="hidden md:block">
            <div class="ml-10 flex items-baseline space-x-4">
              <a routerLink="/" routerLinkActive="text-indigo-600 bg-indigo-50" [routerLinkActiveOptions]="{exact: true}"
                 class="text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-sm font-medium">Home</a>
              <a routerLink="/blogs" routerLinkActive="text-indigo-600 bg-indigo-50"
                 class="text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-sm font-medium">Blogs</a>
              <a routerLink="/about" routerLinkActive="text-indigo-600 bg-indigo-50"
                 class="text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-sm font-medium">About</a>
              <a routerLink="/contact" routerLinkActive="text-indigo-600 bg-indigo-50"
                 class="text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-sm font-medium">Contact</a>
            </div>
          </div>
          <div class="-mr-2 flex md:hidden">
            <button (click)="toggleMenu()" type="button"
                    class="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    aria-controls="mobile-menu" aria-expanded="false">
              <span class="sr-only">Open main menu</span>
              <!-- Menu open: "hidden", Menu closed: "block" -->
              <svg [ngClass]="{'hidden': isOpen, 'block': !isOpen}" class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <!-- Menu open: "block", Menu closed: "hidden" -->
              <svg [ngClass]="{'block': isOpen, 'hidden': !isOpen}" class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div [ngClass]="{'block': isOpen, 'hidden': !isOpen}" class="md:hidden" id="mobile-menu">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a routerLink="/" routerLinkActive="text-indigo-600 bg-indigo-50" [routerLinkActiveOptions]="{exact: true}" (click)="closeMenu()"
                class="block text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a routerLink="/blogs" routerLinkActive="text-indigo-600 bg-indigo-50" (click)="closeMenu()"
                class="block text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-base font-medium">Blogs</a>
            <a routerLink="/about" routerLinkActive="text-indigo-600 bg-indigo-50" (click)="closeMenu()"
                class="block text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-base font-medium">About</a>
            <a routerLink="/contact" routerLinkActive="text-indigo-600 bg-indigo-50" (click)="closeMenu()"
                class="block text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-base font-medium">Contact</a>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  isOpen = false;

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }
  
  closeMenu() {
    this.isOpen = false;
  }
}
