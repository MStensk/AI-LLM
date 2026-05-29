import test from "node:test";
import assert from "node:assert/strict";
import { assessWithLlm } from "../src/llmClient.js";
import { buildUserPrompt, systemPrompt } from "../src/prompts.js";

test("mock assessment returns structured feedback", async () => {
  const result = await assessWithLlm(
    "Denne opgave handler om Dare-Share-Care og beskriver rapportens proces, laeringsmaal, analyse og refleksion over begraensninger.",
    { provider: "mock" }
  );

  assert.equal(typeof result.overallAssessment, "string");
  assert.equal(result.criteria.length, 5);
  assert.ok(result.dialogueQuestions.length >= 4);
});

test("prompts include rubric, sources and assignment text", async () => {
  const prompt = await buildUserPrompt("Min opgavetekst");

  assert.match(systemPrompt, /vejledende/i);
  assert.match(prompt, /Rubric:/);
  assert.match(prompt, /Dare-Share-Care metoden/);
  assert.match(prompt, /Krav til praktikrapport/);
  assert.match(prompt, /Laeringsmaal for praktik/);
  assert.match(prompt, /Min opgavetekst/);
  assert.match(prompt, /dialogueQuestions/);
});
