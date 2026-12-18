import { defineConfig } from 'vite';

// Relativa adresser så att spelet fungerar under /spel/smalandsby/ och i Tauri
export default defineConfig({ base: './' });
