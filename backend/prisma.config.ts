import path from "node:path";
import "dotenv/config";
import type { PrismaConfig } from "prisma";

export default {
	schema: path.join("src", "prisma", "schemas"),
	migrations: {
		path: path.join("src", "prisma", "migrations")
	}
} satisfies PrismaConfig;
