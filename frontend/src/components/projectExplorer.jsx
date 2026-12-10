import { useState } from "react";
import { Link, useLocation, useOutletContext } from "react-router-dom";

const projectImageAliases = {
  "images/deckbuilder.png": "/images/deckbuilder.webp",
  "images/dicegame.png": "/images/dicegame.webp",
  "images/javaconversion.png": "/images/javaconversion.webp",
};

function getProjectImageSource(image) {
  if (typeof image !== "string" || !image.trim()) return null;
  return projectImageAliases[image.replace(/^\/+/, "")] ?? image;
}

function FolderIcon() {
  return (
    <svg
      className="folderIcon"
      viewBox="0 0 64 48"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 5h20l6 7h30v31H4z" fill="currentColor" opacity=".8" />
      <path d="M4 15h56v28H4z" fill="currentColor" />
    </svg>
  );
}

function ProjectExplorer({ featuredOnly = false, showOpenButton = false }) {
  const { projects, projectsLoading, projectsError } = useOutletContext();
  const location = useLocation();
  const displayedProjects = featuredOnly ? projects.slice(0, 3) : projects;
  const [selection, setSelection] = useState(null);
  const selectedProjectId =
    selection?.locationKey === location.key
      ? selection.projectId
      : location.state?.selectedProjectId;
  const selectedProject =
    displayedProjects.find(
      (project) => String(project.id) === String(selectedProjectId),
    ) ?? displayedProjects[0];
  const activeProjectId = selectedProject?.id;
  const previewImage = getProjectImageSource(selectedProject?.image);
  const [failedImage, setFailedImage] = useState(null);

  return (
    <div className="projectExplorer">
      <div className="folderArea">
        {projectsLoading && <p>One moment..</p>}
        {projectsError && (
          <p role="alert">Something went wrong: {projectsError}</p>
        )}
        {!projectsLoading &&
          !projectsError &&
          displayedProjects.length === 0 && <p>No projects yet.</p>}

        {!projectsLoading && !projectsError && displayedProjects.length > 0 && (
          <div className="folderGrid" role="group" aria-label="Projects">
            {displayedProjects.map((project) => (
              <button
                className={`projectFolder${String(project.id) === String(activeProjectId) ? " selected" : ""}`}
                type="button"
                key={project.id}
                aria-pressed={String(project.id) === String(activeProjectId)}
                onClick={() =>
                  setSelection({
                    locationKey: location.key,
                    projectId: project.id,
                  })
                }
              >
                <FolderIcon />
                <span>{project.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <aside className="projectPreview" aria-label="Selected project preview">
          {previewImage && failedImage !== previewImage ? (
            <img
              className="previewImage"
              key={previewImage}
              src={previewImage}
              alt={`${selectedProject.title} preview`}
              loading="lazy"
              decoding="async"
              onError={() => setFailedImage(previewImage)}
            />
          ) : (
            <div className="previewImage imagePlaceholder">
              {previewImage ? "Image preview unavailable" : "No project image"}
            </div>
          )}
          <h2>{selectedProject.title}</h2>
          <p>{selectedProject.description}</p>
          <p className="completionDate">
            Modified:{" "}
            {selectedProject.completion
              ? selectedProject.completion.slice(0, 10)
              : "No completion date"}
          </p>
          {showOpenButton && (
            <Link className="primaryButton" to="/projects">
              Open
            </Link>
          )}
        </aside>
      )}
    </div>
  );
}

export default ProjectExplorer;
