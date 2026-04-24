import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: "src",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: fromRoot("./src/index.html"),
        about: fromRoot("./src/html/about.html"),
        catalog: fromRoot("./src/html/catalog.html"),
        cart: fromRoot("./src/html/cart.html"),
        contact: fromRoot("./src/html/contact.html"),
        product: fromRoot("./src/html/product.html"),
      },
    },
  },
});
