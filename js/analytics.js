/**
 * Vercel Web Analytics
 * Initializes Vercel Web Analytics for the application
 * 
 * This script loads and initializes Vercel Web Analytics.
 * The analytics will automatically track page views and user interactions.
 */

(function() {
  'use strict';
  
  // Create and inject the Vercel Analytics script
  const script = document.createElement('script');
  script.src = 'https://cdn.vercel-insights.com/v1/script.js';
  script.defer = true;
  
  // Add the script to the document head
  document.head.appendChild(script);
  
  // Optional: Configure analytics with beforeSend callback
  // Uncomment and modify if you need to filter or modify events before they're sent
  /*
  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };
  
  window.va('beforeSend', function(event) {
    // Example: Filter out certain URLs
    // if (event.url.includes('/private')) {
    //   return null;
    // }
    return event;
  });
  */
})();
