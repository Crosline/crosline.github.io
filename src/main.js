import './styles.css';
import { hydrate } from 'svelte';
import App from './App.svelte';

// The page is already complete in the HTML. All this does is turn the
// entrance on. The import is also what puts the page's CSS in the build.
document.documentElement.classList.replace('no-js', 'loaded');

hydrate(App, { target: document.getElementById('app') });
