import { askAi, providerStatus } from "../../src/lib/ai-engine";

console.log(
  "configured:",
  providerStatus()
    .map((p) => `${p.id}=${p.configured ? "yes" : "no"}`)
    .join(" ")
);

const res = await askAi("Кратко: чем версия отличается от факта в расследовании?", "ru");
console.log(JSON.stringify({ ok: res.ok, provider: res.ok ? res.provider : res.reason, answer: res.ok ? res.answer.slice(0, 140) : res.message }, null, 2));
