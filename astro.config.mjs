import { defineConfig } from 'astro/config';
import { seitenbau } from './kern/astro.mjs';

// Adresse, Stufe, Sitemap, Weiterleitungen, Entwürfe und Content Security Policy: siehe kern/astro.mjs.
export default defineConfig(seitenbau());
