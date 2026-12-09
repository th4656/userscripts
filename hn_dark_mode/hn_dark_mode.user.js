// ==UserScript==
// @name         HN Dark Mode
// @namespace    https://github.com/homura/userscripts
// @version      1.0.0
// @description  Clean dark mode for Hacker News with zero white flash on load.
// @author       homura
// @match        https://news.ycombinator.com/*
// @icon         https://news.ycombinator.com/y18.svg
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
  'use strict';

  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'dark';

  // Wrapped in html:root so every rule beats HN's news.css loaded after document-start.
  const style = document.createElement('style');
  style.textContent = `
    html:root {
      color-scheme: dark;
      accent-color: #ff6600;
      scrollbar-color: #52525b #18181b;
      background: #121212;

      body {
        background: #121212;
        color: #9a9aa2;
      }

      #hnmain, table[bgcolor="#f6f6ef"] {
        background: #1a1a1a;
      }

      td[bgcolor="#ff6600"] {
        background: #b84700;
      }

      td[bgcolor="#ff6600"] .pagetop,
      td[bgcolor="#ff6600"] .pagetop a:link,
      td[bgcolor="#ff6600"] .pagetop a:visited {
        color: #ffffff;
      }

      .topsel a:link, .topsel a:visited {
        color: #ffffff;
        text-decoration: underline;
      }

      td, .default, .title, .subtext, .yclinks, .comhead {
        color: #9a9aa2;
      }

      a:link, .admin, .admin td, font[color="#000000"], font[color="#000"] {
        color: #e4e4e7;
      }

      a:visited {
        color: #8b8b92;
      }

      .subtext a:link, .subtext a:visited,
      .comhead a:link, .comhead a:visited,
      .hnmore a:link, .hnmore a:visited,
      .reply a:link, .reply a:visited {
        color: #9a9aa2;
      }

      .c00 { color: #e4e4e7; }
      .c00 a:link, .toptext a:link { color: #8ab4f8; }
      .c00 a:visited, .toptext a:visited { color: #b497d6; }
      .c5a, .c5a a:link, .c5a a:visited { color: #b4b4bc; }
      .c73, .c73 a:link, .c73 a:visited { color: #9c9ca4; }
      .c82, .c82 a:link, .c82 a:visited { color: #8a8a92; }
      .c88, .c88 a:link, .c88 a:visited { color: #7c7c84; }
      .c9c, .c9c a:link, .c9c a:visited { color: #6b6b72; }
      .cae, .cae a:link, .cae a:visited { color: #5c5c63; }
      .cbe, .cbe a:link, .cbe a:visited { color: #4d4d54; }
      .cce, .cce a:link, .cce a:visited { color: #3f3f46; }
      .cdd, .cdd a:link, .cdd a:visited { color: #323238; }

      font[color="#3c963c"] {
        color: #5ec95e;
      }

      pre, code {
        background: #242428;
        border-radius: 3px;
      }

      pre {
        padding: 6px 8px;
        border: 1px solid #323238;
      }

      input, textarea, select {
        background: #121212;
        color: #e4e4e7;
        border: 1px solid #3f3f46;
        border-radius: 2px;
      }

      input[type="submit"], button {
        background: #2c2c32;
        color: #e4e4e7;
        border: 1px solid #4a4a52;
        padding: 2px 8px;
        cursor: pointer;
      }

      input[type="submit"]:hover, button:hover {
        background: #3a3a42;
      }

      input[readonly] {
        background: transparent;
        color: #9a9aa2;
        border: none;
      }

      #hn-parent-preview {
        background: #202024;
        color: #e4e4e7;
        box-shadow: 0 4px 16px rgb(0 0 0 / 0.55);
      }
    }
  `;

  const root = document.head || document.documentElement;
  root.appendChild(meta);
  root.appendChild(style);
})();
