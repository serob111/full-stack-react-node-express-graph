import { createApp } from "./app";

const PORT = Number(process.env.PORT ?? 4000);

createApp().then((app) => {
  app.listen(PORT, () => {
    console.log(`GraphQL running on http://localhost:${PORT}/fantasy`);
  });
});
