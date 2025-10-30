import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h1 class="text-4xl font-bold text-gray-900 mb-2">Contact Us</h1>
      <p class="text-gray-600 mb-6">Have a question or suggestion? Fill out the form below.</p>
      <form #contactForm="ngForm" (ngSubmit)="handleSubmit(contactForm.valid)" novalidate>
        <div class="space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" name="name" id="name" required ngModel #name="ngModel"
                   class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
          </div>
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" name="email" id="email" required email ngModel #email="ngModel"
                   class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
          </div>
          <div>
            <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
            <textarea id="message" name="message" rows="4" required ngModel #message="ngModel"
                      class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
          </div>
          <div>
            <button type="submit" [disabled]="!contactForm.valid"
                    class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300">
              Send Message
            </button>
          </div>
        </div>
      </form>
    </div>
  `,
})
export class ContactComponent implements OnInit {
  constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit(): void {
    this.titleService.setTitle('Contact Us | NgBlog SEO');
    this.metaService.updateTag({ name: 'description', content: 'Get in touch with us. We\'d love to hear your feedback or suggestions.' });
    this.metaService.updateTag({ property: 'og:title', content: 'Contact Us | NgBlog SEO' });
    this.metaService.updateTag({ property: 'og:description', content: 'Get in touch with us. We\'d love to hear your feedback or suggestions.' });
  }

  handleSubmit(isValid: boolean | null): void {
    if (isValid) {
      alert("Thank you for your message! This is a demo and the form is not connected to a backend.");
    }
  }
}
