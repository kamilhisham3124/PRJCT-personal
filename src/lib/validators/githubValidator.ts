import { z } from "zod";

export const RawGitHubCommitSchema = z.object({
  sha: z.string(),
  commit: z.object({
    message: z.string(),
    author: z.object({ date: z.string() }),
    verification: z.object({ verified: z.boolean() }).optional(),
  }),
});

export const GitHubCommitItemSchema = z.object({
  sha: z.string(),
  message: z.string(),
  authoredAt: z.string(),
  verified: z.boolean(),
});

export const GitHubAccessorRequestSchema = z.object({
  repoOwner: z.string().min(1),
  repoName: z.string().min(1),
  maxCommits: z.number().int().positive().optional().default(10),
  repositoryStatus: z.enum(["public", "private_pending_publication"]).optional().default("public"),
});

export const GitHubAccessorResponseSchema = z.object({
  commits: z.array(GitHubCommitItemSchema),
  repoUrl: z.string().url(),
  fetchedAt: z.string().datetime(),
});

export type GitHubAccessorRequest = z.infer<typeof GitHubAccessorRequestSchema>;
export type GitHubAccessorResponse = z.infer<typeof GitHubAccessorResponseSchema>;
export type GitHubCommitItem = z.infer<typeof GitHubCommitItemSchema>;
