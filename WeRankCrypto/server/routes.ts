import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { insertUserSchema } from "@shared/schema";
import { storage } from "./storage";

function formatValidationError(error: any) {
  return error?.flatten?.().fieldErrors ?? undefined;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.post("/api/users", async (req: Request, res: Response, next: NextFunction) => {
    const parsed = insertUserSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        message: "invalid request body",
        errors: formatValidationError(parsed.error),
      });
      return;
    }

    try {
      const user = await storage.createUser(parsed.data);
      res.status(201).json(user);
    } catch (error: any) {
      if (error?.status) {
        res.status(error.status).json({ message: error.message });
        return;
      }

      next(error);
    }
  });

  app.get("/api/users/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await storage.getUser(req.params.id);

      if (!user) {
        res.status(404).json({ message: "user not found" });
        return;
      }

      res.json(user);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/users", async (req: Request, res: Response, next: NextFunction) => {
    const username = typeof req.query.username === "string" ? req.query.username : undefined;

    if (!username) {
      res.status(400).json({ message: "username query parameter is required" });
      return;
    }

    try {
      const user = await storage.getUserByUsername(username);

      if (!user) {
        res.status(404).json({ message: "user not found" });
        return;
      }

      res.json(user);
    } catch (error) {
      next(error);
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
