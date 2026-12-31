import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
    // depending on your application, base can also be "/"
    base: '',
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [react()],
    server: {
        // this ensures that the browser opens upon server start
        open: true,
        // this sets a default port to 3000
        port: 3000,
    },
}));