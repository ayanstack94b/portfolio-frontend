"use client";

import { useState } from "react";

import WorkCover from "./WorkCover";
import WorkFilters from "./WorkFilters";
import ProjectCollection from "./ProjectCollection";

import { projects } from "@/src/data/projects";
import CollaborationCTA from "../collaboration-cta/CollaborationCTA";

import "./WorkPage.css";

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects.filter((project) => project.publicationStatus === "published")
      : projects.filter(
          (project) =>
            project.publicationStatus === "published" &&
            project.workCategory === activeFilter,
        );

  return (
    <div className="work-page">
      <div className="container">
        <WorkCover />

        <WorkFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <ProjectCollection projects={filteredProjects} />

        <CollaborationCTA />

        
      </div>
    </div>
  );
}
