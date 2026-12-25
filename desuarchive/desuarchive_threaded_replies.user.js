// ==UserScript==
// @name         Desuarchive Threaded Replies
// @namespace    http://tampermonkey.net/
// @version      2.2
// @description  Nests replies under the posts they quote with compact spacing and a toggle to hide/show branches.
// @author       Gemini
// @match        *://desuarchive.org/*/thread/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const style = document.createElement('style');
    style.textContent = `
        /* Start replies below OP's floated thumbnail instead of offset ~300px right */
        article.thread > aside.posts,
        article.thread > .thread_replies_container {
            clear: both;
        }
        /* Drop FoolFuuka's extra 16px left margin on top-level replies */
        article.thread > aside.posts > article.post {
            margin-left: 0 !important;
        }
        /* Keep direct replies to OP flush left without an extra indent level */
        article.thread > .thread_replies_container {
            margin-left: 0;
            margin-bottom: 6px;
        }
        .thread_replies_container {
            margin-left: 8px;
            padding-left: 8px;
            border-left: 1px dashed #666;
            margin-top: 4px;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        /* Cap indentation past 5 nesting levels so deep chains stay readable */
        .thread_replies_container .thread_replies_container .thread_replies_container .thread_replies_container .thread_replies_container .thread_replies_container {
            margin-left: 2px;
            padding-left: 4px;
        }
        article.post.is_nested {
            border: 1px solid rgba(128, 128, 128, 0.2) !important;
            margin: 0 !important;
            width: auto !important;
            display: block !important;
            min-width: 0;
        }
        .thread-toggle {
            cursor: pointer;
            margin-left: 5px;
            font-family: monospace;
            font-weight: bold;
            color: #777;
            user-select: none;
        }
        .thread-toggle:hover {
            color: #fff;
            background: #444;
        }
        .replies-hidden {
            display: none !important;
        }
        @media (max-width: 800px) {
            .thread_replies_container {
                margin-left: 4px;
                padding-left: 6px;
            }
        }
    `;
    document.head.appendChild(style);

    const addToggleButton = (post, container) => {
        const header = post.querySelector(':scope > header .post_data, :scope > .post_wrapper > header .post_data');
        if (!header || header.querySelector('.thread-toggle')) return;

        const toggle = document.createElement('span');
        toggle.className = 'thread-toggle';
        toggle.textContent = '[-]';
        toggle.title = 'Toggle Replies';

        toggle.onclick = (e) => {
            e.preventDefault();
            const isHidden = container.classList.toggle('replies-hidden');
            toggle.textContent = isHidden ? '[+]' : '[-]';
        };

        header.appendChild(toggle);
    };

    const threadNester = () => {
        const postMap = new Map();
        document.querySelectorAll('article.post, article.thread').forEach(post => {
            if (post.id) postMap.set(post.id, post);
        });

        const postArray = Array.from(document.querySelectorAll('article.post'));

        postArray.forEach(post => {
            const firstQuote = post.querySelector(':scope > .post_wrapper > .text .backlink, :scope > .text .backlink');
            if (!firstQuote) return;

            const parentId = firstQuote.getAttribute('data-post');
            const parentElement = postMap.get(parentId);

            if (parentElement && parentElement !== post && !post.contains(parentElement)) {
                let repliesContainer = parentElement.querySelector(':scope > .thread_replies_container');
                if (!repliesContainer) {
                    repliesContainer = document.createElement('div');
                    repliesContainer.className = 'thread_replies_container';

                    const postsAside = parentElement.querySelector(':scope > aside.posts');
                    if (postsAside) {
                        parentElement.insertBefore(repliesContainer, postsAside);
                    } else {
                        parentElement.appendChild(repliesContainer);
                    }

                    addToggleButton(parentElement, repliesContainer);
                }

                const stub = post.previousElementSibling;
                if (stub && stub.matches('.post.stub')) {
                    stub.style.display = 'none';
                }

                post.classList.add('is_nested');
                repliesContainer.appendChild(post);
            }
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', threadNester);
    } else {
        threadNester();
    }
})();
