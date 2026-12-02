import { AI_PROVIDERS } from "../../src/lib/ai-engine";

const q = "Ответь одним коротким предложением: что такое полярное сияние?";

for (const p of AI_PROVIDERS) {
  const configured = p.envKeys.every((k) => Boolean(process.env[k]));
  if (!configured) {
    console.log(`${p.id}: NOT_CONFIGURED`);
    continue;
  }
  try {
    const answer = await p.run(q, "Russian");
    console.log(`${p.id}: OK :: ${answer.slice(0, 100).replace(/\s+/g, " ")}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown";
    console.log(`${p.id}: FAIL :: ${msg.slice(0, 220).replace(/\s+/g, " ")}`);
  }
}
