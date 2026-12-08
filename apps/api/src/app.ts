import cors from "@fastify/cors";
import Fastify from "fastify";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.register(cors, { origin: true });
  app.get<{ Reply: { name: string } }>("/hello", async () => ({
    name: "GameRec",
  }));

  return app;
}
