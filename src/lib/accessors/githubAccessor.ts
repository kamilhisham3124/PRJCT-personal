import {
  GitHubAccessorRequest,
  GitHubAccessorResponse,
  GitHubAccessorResponseSchema,
} from "../validators/githubValidator";
import { AccessorErrorEnvelope } from "../validators/errorEnvelope";

export type AccessorResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: AccessorErrorEnvelope };
interface RawGitHubCommit {
  sha: string;
  commit: { message: string; author: { date: string }; verification: { verified: boolean } };
}
export async function githubAccessor(
  request: GitHubAccessorRequest
): Promise<AccessorResult<GitHubAccessorResponse>> {
  const token = process.env.GITHUB_API_TOKEN;
  const url = `https://api.github.com/repos/${request.repoOwner}/${request.repoName}/commits?per_page=${request.maxCommits || 10}`;

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "kamil-portfolio-systems",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      headers,
      next: { revalidate: 3600 },
    });

    if (response.status === 404) {
      return {
        ok: false,
        error: {
          errorType: "repository_not_found",
          occurredAt: new Date().toISOString(),
          retryable: false,
        },
      };
    }

    if (response.status === 403 || response.status === 429) {
      return {
        ok: false,
        error: {
          errorType: "rate_limited",
          occurredAt: new Date().toISOString(),
          retryable: true,
        },
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        error: {
          errorType: "upstream_unavailable",
          occurredAt: new Date().toISOString(),
          retryable: true,
        },
      };
    }

    const rawCommits = await response.json();
    if (!Array.isArray(rawCommits)) {
      return {
        ok: false,
        error: {
          errorType: "schema_invalid",
          occurredAt: new Date().toISOString(),
          retryable: false,
        },
      };
    }

    const commits = (rawCommits as RawGitHubCommit[]).map((item) => ({
      sha: (item.sha || "").substring(0, 40),
      message: (item.commit?.message || "Commit record").split("\n")[0],
      authoredAt: item.commit?.author?.date || new Date().toISOString(),
      verified: Boolean(item.commit?.verification?.verified),
    }));

    const parsed = GitHubAccessorResponseSchema.safeParse({
      commits,
      repoUrl: `https://github.com/${request.repoOwner}/${request.repoName}`,
      fetchedAt: new Date().toISOString(),
    });

    if (!parsed.success) {
      return {
        ok: false,
        error: {
          errorType: "schema_invalid",
          occurredAt: new Date().toISOString(),
          retryable: false,
        },
      };
    }

    return { ok: true, data: parsed.data };
  } catch (err) {
    console.error("[githubAccessor] Failed to fetch GitHub commits:", err);
    return {
      ok: false,
      error: {
        errorType: "network_failure",
        occurredAt: new Date().toISOString(),
        retryable: true,
      },
    };
  }
}
