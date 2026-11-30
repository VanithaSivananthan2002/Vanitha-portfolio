"use client";

import React, { useEffect, useMemo, useState } from "react";
import { personalData } from "@/data/portfolioData";
import { Github, GitFork, Star, Code2, ExternalLink, Calendar, FolderGit2 } from "lucide-react";
import { motion } from "framer-motion";

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

const GITHUB_USERNAME = "VanithaSivananthan2002";

const INITIAL_USER: GitHubUser = {
  login: GITHUB_USERNAME,
  public_repos: 4,
  followers: 0,
  following: 0,
  html_url: "https://github.com/VanithaSivananthan2002",
  created_at: "2025-04-28T04:01:06Z",
};

const INITIAL_REPOS: GitHubRepo[] = [
  {
    name: "CornAI",
    description: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/VanithaSivananthan2002/CornAI",
    updated_at: "2026-11-25T15:29:22Z",
  },
  {
    name: "Vanitha-portfolio",
    description: null,
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/VanithaSivananthan2002/Vanitha-portfolio",
    updated_at: "2026-08-29T06:28:03Z",
  },
  {
    name: "s.vanitha_CA_DF1_46351",
    description: null,
    language: "Jupyter Notebook",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/VanithaSivananthan2002/s.vanitha_CA_DF1_46351",
    updated_at: "2026-07-12T07:40:19Z",
  },
  {
    name: "cornleaf_disease",
    description: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/VanithaSivananthan2002/cornleaf_disease",
    updated_at: "2026-07-12T07:38:04Z",
  },
];

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "bg-amber-400",
  TypeScript: "bg-blue-500",
  "Jupyter Notebook": "bg-orange-500",
  Python: "bg-emerald-500",
  HTML: "bg-rose-500",
  CSS: "bg-teal-400",
  PHP: "bg-violet-400",
};

export function GitHubSection() {
  const [ghUser, setGhUser] = useState<GitHubUser>(INITIAL_USER);
  const [repos, setRepos] = useState<GitHubRepo[]>(INITIAL_REPOS);

  useEffect(() => {
    let active = true;

    const loadGitHubData = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
        ]);

        if (!active) return;

        if (userRes.ok) {
          const userData = (await userRes.json()) as GitHubUser;
          setGhUser(userData);
        }
        if (reposRes.ok) {
          const repoData = (await reposRes.json()) as GitHubRepo[];
          if (Array.isArray(repoData) && repoData.length > 0) {
            setRepos(repoData);
          }
        }
      } catch {
        // Keep verified baseline GitHub data if API rate limit or offline
      }
    };

    loadGitHubData();
    return () => {
      active = false;
    };
  }, []);

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    [repos]
  );

  const totalForks = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
    [repos]
  );

  const topLanguages = useMemo(() => {
    const counts: Record<string, number> = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const totalWithLang = Object.values(counts).reduce((a, b) => a + b, 0);
    if (!totalWithLang) return [];

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        percentage: Math.round((count / totalWithLang) * 100),
        color: LANGUAGE_COLORS[name] || "bg-emerald-500",
      }));
  }, [repos]);

  const joinedYear = ghUser.created_at
    ? new Date(ghUser.created_at).getFullYear()
    : 2025;

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <Github className="w-4 h-4" />
            <span>Open Source Activity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            GitHub <span className="text-gradient">Profile & Repositories</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Real-time overview of my public GitHub repositories and primary languages.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Stats & Languages */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-primary/30 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6F4E37] to-[#C06C47] text-white flex items-center justify-center shadow-md shadow-[#6F4E37]/20">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white font-display text-lg">
                      @{ghUser.login}
                    </h3>
                    <p className="text-xs text-primary dark:text-accent font-mono">
                      Member since {joinedYear}
                    </p>
                  </div>
                </div>

                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary dark:text-accent transition-colors"
                  aria-label="View on GitHub"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Real Stat Counters Row */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800/80">
                  <span className="text-2xl font-extrabold text-gray-900 dark:text-white font-display">
                    {ghUser.public_repos}
                  </span>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">
                    Public Repos
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800/80">
                  <span className="text-2xl font-extrabold text-primary dark:text-accent font-display">
                    {totalStars}
                  </span>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">
                    Stars
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800/80">
                  <span className="text-2xl font-extrabold text-[#C06C47] dark:text-[#E08E6D] font-display">
                    {totalForks}
                  </span>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">
                    Forks
                  </p>
                </div>
              </div>

              {/* Language Distribution from actual repos */}
              {topLanguages.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-gray-200 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-primary" />
                    <span>Languages Used</span>
                  </h4>

                  <div className="space-y-2">
                    {topLanguages.map((lang) => (
                      <div key={lang.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-gray-800 dark:text-slate-200">{lang.name}</span>
                          <span className="text-gray-500 dark:text-slate-400">{lang.percentage}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full ${lang.color} rounded-full`}
                            style={{ width: `${lang.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column: Actual Public Repositories */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-primary dark:text-accent" />
                <span>Public Repositories ({repos.length})</span>
              </h3>
              <a
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-primary dark:text-accent hover:underline flex items-center gap-1"
              >
                <span>View All on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {repos.map((repo) => (
                <motion.a
                  key={repo.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card p-5 rounded-2xl border border-gray-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-200 flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-primary dark:text-accent truncate group-hover:underline">
                        {repo.name}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    </div>

                    <p className="text-xs text-gray-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {repo.description || "Public GitHub repository"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-slate-400 pt-3 border-t border-gray-200 dark:border-slate-800">
                    <span className="font-semibold text-gray-700 dark:text-slate-300">
                      {repo.language || "Repository"}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(repo.updated_at).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <GitFork className="w-3 h-3" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
