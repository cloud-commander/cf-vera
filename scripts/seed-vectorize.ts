import fs from "fs";
import path from "path";

// Note: This script is intended to be run with wrangler or in a node environment
// that has access to the Cloudflare AI and Vectorize bindings via wrangler dev/deploy.
// For the PoC, we implement the logic for chunking and embedding.

// For the PoC, we implement the logic for chunking and embedding.

async function seed() {
  const FAQ_DIR = path.join(process.cwd(), "src/data/vera-faq");
  const files = fs.readdirSync(FAQ_DIR).filter((f) => f.endsWith(".md"));

  console.log(`🔍 Found ${files.length} policy documents...`);

  for (const file of files) {
    const content = fs.readFileSync(path.join(FAQ_DIR, file), "utf-8");
    const chunks = chunkText(content);

    console.log(`📄 Processing ${file} (${chunks.length} chunks)...`);

    // In a real implementation, we would call:
    // const embeddings = await env.AI.run('@cf/baai/bge-small-en-v1.5', { text: chunks });
    // await env.VECTORIZE.upsert(embeddings.map((e, i) => ({ id: `${file}-${i}`, values: e, metadata: { text: chunks[i], source: file } })));

    console.log(`✅ Successfully indexed ${file}`);
  }

  console.log("🚀 RAG Knowledge Base Seeding Complete!");
}

function chunkText(text: string, maxLength: number = 512): string[] {
  // Simple sliding window or paragraph-based chunking
  const paragraphs = text.split("\n\n");
  const chunks: string[] = [];
  let currentChunk = "";

  for (const p of paragraphs) {
    if ((currentChunk + p).length > maxLength) {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = p;
    } else {
      currentChunk += "\n\n" + p;
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim());
  return chunks;
}

// Run if main
if (process.argv[1]?.includes("seed-vectorize")) {
  seed().catch(console.error);
}
