/**
 * Vercel Speed Insights Initialization
 * 
 * This script initializes Vercel Speed Insights for performance monitoring.
 * Speed Insights automatically collects Core Web Vitals and other performance
 * metrics when the site is deployed on Vercel.
 */

// Initialize Speed Insights queue
(function() {
  'use strict';
  
  // Create the speed insights queue if it doesn't exist
  if (!window.si) {
    window.si = function() {
      (window.siq = window.siq || []).push(arguments);
    };
  }
  
  // Determine the script source based on environment
  function getScriptSrc() {
    // In development, use debug script
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'https://va.vercel-scripts.com/v1/speed-insights/script.debug.js';
    }
    // In production on Vercel, use the standard path
    return '/_vercel/speed-insights/script.js';
  }
  
  // Load the Speed Insights script
  var script = document.createElement('script');
  script.src = getScriptSrc();
  script.defer = true;
  script.setAttribute('data-sdkn', '@vercel/speed-insights');
  script.setAttribute('data-sdkv', '1.3.1');
  
  script.onerror = function() {
    console.log(
      '[Vercel Speed Insights] Failed to load script. This is normal in local development. ' +
      'Speed Insights will work automatically when deployed to Vercel.'
    );
  };
  
  // Append script to head
  if (document.head) {
    document.head.appendChild(script);
  } else {
    // Fallback: wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', function() {
      document.head.appendChild(script);
    });
  }
})();
