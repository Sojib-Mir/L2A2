import { Router } from "express";
import { createIssue } from "../controllers/issue.controller";

const router = Router();

router.post("/issues", createIssue);





// router.get("/issues?sort=newest", () => {});
// router.get("/issues/:id", () => {});
// router.patch("/issues/:id", () => {});
// router.delete("/issues/:id", () => {});

export default router;
