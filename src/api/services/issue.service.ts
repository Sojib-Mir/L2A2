import { sql } from "../../db";
import type { NewIssue } from "../../types";
import authService from "./auth.service";

class IssueService {
  async createIssueIntoDB({ title, description, type, reporter_id }: NewIssue) {
    const user = await authService.getUserById(String(reporter_id));

    if (!reporter_id || String(reporter_id) === "undefined"){
      throw new Error("ব্যবহারকারীর আইডি পাওয়া যায়নি বা আইডিটি সঠিক নয়!");
    }

      await sql`
      INSERT INTO orders (reporter_id, title, description, type)
      VALUES (${reporter_id}, ${title}, ${description}, ${type})
      RETURNING reporter_id, title, description, type
    `;
  }
}

export default new IssueService();
