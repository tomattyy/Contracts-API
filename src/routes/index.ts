import { Router } from "express";
import { AppDataSource } from "../config/database";
import { ContractController } from "../controllers/ContractController";
import { metricsController } from "../middlewares/metricsMiddleware";

const router = Router();
const contractController = new ContractController();

router.post("/contracts", (req, res, next) =>
  contractController.handle(req, res).catch(next),
);
router.get("/metrics", metricsController);
router.get("/health", async (_req, res) => {
  const version = process.env.APP_VERSION ?? "unknown";
  try {
    await AppDataSource.query("SELECT 1");
    res.status(200).json({ status: "ok", version });
  } catch {
    res.status(503).json({ status: "unavailable", version });
  }
});

export { router };
