"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import type { ProjectSummary } from "@/lib/data/projects";

interface PortfolioFiltersProps {
  projects: ProjectSummary[];
  platforms: readonly string[];
  industries: readonly string[];
  projectTypes: readonly string[];
  /** Optional solution dimension (development experience). */
  solutions?: readonly string[];
  platformLabel?: string;
  industryLabel?: string;
  typeLabel?: string;
  solutionLabel?: string;
  emptyTitle: string;
  emptyMessage: string;
}

const selectClasses =
  "mt-1.5 w-full min-h-11 border-2 border-brand-navy/25 bg-white px-3 py-2 text-sm text-brand-navy focus:border-brand-cyan-ink focus:outline-none focus:ring-2 focus:ring-brand-cyan/40";

/**
 * Client-side portfolio filtering (platform / solution / industry / type).
 * Sprint 7 moves querying server-side against Supabase; the UI contract
 * stays the same.
 */
export function PortfolioFilters({
  projects,
  platforms,
  industries,
  projectTypes,
  solutions,
  platformLabel = "Platform",
  industryLabel = "Industry",
  typeLabel = "Project type",
  solutionLabel = "Solution",
  emptyTitle,
  emptyMessage,
}: PortfolioFiltersProps) {
  const [platform, setPlatform] = useState("");
  const [solution, setSolution] = useState("");
  const [industry, setIndustry] = useState("");
  const [projectType, setProjectType] = useState("");

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        if (platform && !project.platforms.includes(platform)) return false;
        if (solution && !project.solutions?.includes(solution)) return false;
        if (industry && !project.industries.includes(industry)) return false;
        if (projectType && project.projectType !== projectType) return false;
        return true;
      }),
    [projects, platform, solution, industry, projectType],
  );

  const hasActiveFilters = Boolean(platform || solution || industry || projectType);

  function resetFilters() {
    setPlatform("");
    setSolution("");
    setIndustry("");
    setProjectType("");
  }

  const gridClass = solutions?.length
    ? "grid gap-5 border-2 border-t-0 border-brand-navy bg-white px-5 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4"
    : "grid gap-5 border-2 border-t-0 border-brand-navy bg-white px-5 py-6 sm:grid-cols-3 sm:px-6";

  return (
    <div>
      <div aria-hidden="true" className="swift-stripes h-2 w-full" />
      <form
        onSubmit={(event) => event.preventDefault()}
        className={gridClass}
        aria-label="Filter projects"
      >
        <div>
          <label htmlFor="filter-platform" className="text-sm font-semibold text-brand-navy">
            {platformLabel}
          </label>
          <select
            id="filter-platform"
            value={platform}
            onChange={(event) => setPlatform(event.target.value)}
            className={selectClasses}
          >
            <option value="">All platforms</option>
            {platforms.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {solutions?.length ? (
          <div>
            <label htmlFor="filter-solution" className="text-sm font-semibold text-brand-navy">
              {solutionLabel}
            </label>
            <select
              id="filter-solution"
              value={solution}
              onChange={(event) => setSolution(event.target.value)}
              className={selectClasses}
            >
              <option value="">All solutions</option>
              {solutions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div>
          <label htmlFor="filter-industry" className="text-sm font-semibold text-brand-navy">
            {industryLabel}
          </label>
          <select
            id="filter-industry"
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
            className={selectClasses}
          >
            <option value="">All industries</option>
            {industries.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-type" className="text-sm font-semibold text-brand-navy">
            {typeLabel}
          </label>
          <select
            id="filter-type"
            value={projectType}
            onChange={(event) => setProjectType(event.target.value)}
            className={selectClasses}
          >
            <option value="">All project types</option>
            {projectTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </form>

      {hasActiveFilters ? (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p role="status" className="text-sm text-brand-navy/70">
            Showing {filtered.length} of {projects.length} projects
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-11 text-sm font-semibold text-brand-cyan-ink underline underline-offset-4 hover:text-brand-purple"
          >
            Clear filters
          </button>
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10">
          <EmptyState title={hasActiveFilters ? "No projects match those filters" : emptyTitle}>
            <p>{hasActiveFilters ? "Try a different combination — or clear the filters to see everything published so far." : emptyMessage}</p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="wing-btn mt-4 inline-flex min-h-11 items-center border-2 border-brand-navy px-5 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-purple hover:text-white"
              >
                Clear filters
              </button>
            ) : null}
          </EmptyState>
        </div>
      )}
    </div>
  );
}
