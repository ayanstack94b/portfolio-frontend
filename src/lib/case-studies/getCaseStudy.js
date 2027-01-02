import fs from "node:fs/promises";
import path from "node:path";

export async function getCaseStudy(slug) {
  if (typeof slug !== "string" || !/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "case-studies",
    `${slug}.json`,
  );

  try {
    const fileContent = await fs.readFile(filePath, "utf8");
    const caseStudy = JSON.parse(fileContent);

    if (caseStudy.slug !== slug || caseStudy.status !== "published") {
      return null;
    }

    return caseStudy;
  } catch (error) {
    if (error.code === "ENOENT" || error instanceof SyntaxError) {
      return null;
    }

    throw error;
  }
}
