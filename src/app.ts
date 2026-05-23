import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import logger from "./middleware/logger";
import globalErrorHandler from "./middleware/globalErrorHandler";
import authRoutes from "./api/routes/auth.route";
import issueRoutes from "./api/routes/issue.route";

const app: Application = express();

app.use(logger);
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("hello world");
});

app.use("/api/auth", authRoutes);
app.use("/api", issueRoutes);
app.use(globalErrorHandler);

export default app;
