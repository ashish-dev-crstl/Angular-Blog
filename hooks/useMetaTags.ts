
import { useEffect } from 'react';

interface MetaTags {
  title: string;
  description: string;
  image?: string;
}

const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.querySelector(selector) as HTMLMetaElement;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export const useMetaTags = ({ title, description, image }: MetaTags) => {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    
    // Construct the full URL for OG tags including the hash path
    const ogUrl = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
    setMetaTag('property', 'og:url', ogUrl);

    if (image) {
      // Use the absolute URL provided by picsum.photos
      setMetaTag('property', 'og:image', image);
    }

  }, [title, description, image]);
};
