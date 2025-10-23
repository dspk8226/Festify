// Add polyfill for ReadableStream
if (typeof ReadableStream === 'undefined') {
  global.ReadableStream = class ReadableStream {
    constructor() {}
    // Minimal implementation
  };
}

// Run the actual entry point
require('./node_modules/expo/AppEntry');