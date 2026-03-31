#!/usr/bin/env node
import chalk from "chalk";
import { z } from "zod";

const TaskSchema = z.object({
  prompt: z.string().min(3),
});

type Step = {
  id: string;
  title: string;
  owner: "planner" | "coder" | "reviewer";
};

function makePlan(prompt: string): Step[] {
  return [
    { id: "S1", title: `Understand request: "${prompt}"`, owner: "planner" },
    { id: "S2", title: "Inspect relevant files and dependencies", owner: "planner" },
    { id: "S3", title: "Apply minimal code changes", owner: "coder" },
    { id: "S4", title: "Run verification checks (lint/test/build)", owner: "reviewer" },
    { id: "S5", title: "Prepare diff summary and next actions", owner: "reviewer" },
  ];
}

function estimateRisk(prompt: string): { confidence: number; blastRadius: "low" | "medium" | "high" } {
  const lower = prompt.toLowerCase();
  const risky = ["database", "migration", "auth", "payment", "delete", "security"];
  const score = risky.some((key) => lower.includes(key)) ? 0.62 : 0.86;
  const blastRadius = score < 0.7 ? "high" : score < 0.8 ? "medium" : "low";
  return { confidence: score, blastRadius };
}

function printHeader() {
  console.log(chalk.hex("#9D7CFF").bold("\nAetherQuill"));
  console.log(chalk.gray("Agentic coding orchestration for creative, safe delivery.\n"));
}

function run() {
  const prompt = process.argv.slice(2).join(" ").trim();
  const parsed = TaskSchema.safeParse({ prompt });

  if (!parsed.success) {
    console.error(chalk.red("Usage: aetherquill \"your coding request\""));
    process.exit(1);
  }

  printHeader();
  console.log(chalk.cyan("Request: ") + parsed.data.prompt);

  const plan = makePlan(parsed.data.prompt);
  console.log(chalk.yellow("\nPlan"));
  for (const step of plan) {
    console.log(`- [${step.id}] (${step.owner}) ${step.title}`);
  }

  const risk = estimateRisk(parsed.data.prompt);
  console.log(chalk.yellow("\nRisk Signal"));
  console.log(`- confidence: ${(risk.confidence * 100).toFixed(0)}%`);
  console.log(`- blast radius: ${risk.blastRadius}`);

  console.log(chalk.green("\nNext"));
  console.log("- connect this CLI to real tools (git, shell, file edits, tests)");
  console.log("- add session replay logs");
  console.log("- add multi-agent execution with approval gates\n");
}

run();
