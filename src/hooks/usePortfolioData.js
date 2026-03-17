import { useEffect, useMemo, useState } from "react";
import { defaultProfile } from "../data/defaultProfile";

const STORAGE_KEY = "sanket-portfolio-data";
const THEME_KEY = "sanket-portfolio-theme";
const AUTH_KEY = "sanket-portfolio-admin";

function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function persistStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function normalizeGithubRepo(repo) {
  const techStack = [...new Set([repo.language, ...(repo.topics || [])].filter(Boolean))];

  return {
    id: `github-${repo.id}`,
    name: repo.name,
    description: repo.description || "Repository from GitHub profile.",
    techStack,
    githubUrl: repo.html_url,
    liveDemo: repo.homepage || "",
    featured: false,
    source: "GitHub",
    updatedAt: repo.updated_at,
    stargazers: repo.stargazers_count,
  };
}

function normalizeProjectKey(project) {
  return (project.githubUrl || project.name || "")
    .toLowerCase()
    .replace(/\.git$/, "")
    .replace(/[^a-z0-9]+/g, "-");
}

export function usePortfolioData() {
  const [portfolio, setPortfolio] = useState(defaultProfile);
  const [theme, setTheme] = useState("dark");
  const [isAdmin, setIsAdmin] = useState(false);
  const [githubProjects, setGithubProjects] = useState([]);
  const [githubStatus, setGithubStatus] = useState({ loading: true, error: "" });

  useEffect(() => {
    const savedData = readStorage(STORAGE_KEY, null);
    const savedTheme = readStorage(THEME_KEY, "dark");
    const auth = readStorage(AUTH_KEY, false);

    if (savedData) {
      setPortfolio(savedData);
    }

    setTheme(savedTheme || "dark");
    setIsAdmin(Boolean(auth));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    persistStorage(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    persistStorage(STORAGE_KEY, portfolio);
  }, [portfolio]);

  useEffect(() => {
    persistStorage(AUTH_KEY, isAdmin);
  }, [isAdmin]);

  useEffect(() => {
    async function fetchRepos() {
      setGithubStatus({ loading: true, error: "" });

      try {
        const response = await fetch(
          `https://api.github.com/users/${portfolio.github.username}/repos?sort=updated&per_page=100`,
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load GitHub repositories right now.");
        }

        const repos = await response.json();

        const parsed = repos
          .filter((repo) => !repo.fork)
          .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
          .map(normalizeGithubRepo);

        setGithubProjects(parsed);
        setGithubStatus({ loading: false, error: "" });
      } catch (error) {
        setGithubProjects([]);
        setGithubStatus({
          loading: false,
          error: error.message || "GitHub projects could not be loaded.",
        });
      }
    }

    fetchRepos();
  }, [portfolio.github.username]);

  const allProjects = useMemo(() => {
    const remainingGithub = new Map(
      githubProjects.map((project) => [normalizeProjectKey(project), project])
    );

    const featuredProjects = portfolio.customProjects.map((project) => {
      const match =
        remainingGithub.get(normalizeProjectKey(project)) ||
        remainingGithub.get(normalizeProjectKey({ name: project.name }));

      if (!match) {
        return {
          ...project,
          source: "Featured",
        };
      }

      remainingGithub.delete(normalizeProjectKey(match));

      return {
        ...match,
        ...project,
        techStack:
          project.techStack && project.techStack.length
            ? project.techStack
            : match.techStack,
        githubUrl: project.githubUrl || match.githubUrl,
        source: "Featured",
        featured: true,
      };
    });

    return [...featuredProjects, ...remainingGithub.values()];
  }, [portfolio.customProjects, githubProjects]);

  function updatePersonal(field, value) {
    setPortfolio((current) => ({
      ...current,
      personal: {
        ...current.personal,
        [field]: value,
      },
    }));
  }

  function updateSocial(field, value) {
    setPortfolio((current) => ({
      ...current,
      social: {
        ...current.social,
        [field]: value,
      },
    }));
  }

  function updateGithubUsername(username) {
    setPortfolio((current) => ({
      ...current,
      github: {
        username,
      },
    }));
  }

  function updateSummary(field, value) {
    setPortfolio((current) => ({
      ...current,
      personal: {
        ...current.personal,
        [field]: value,
      },
    }));
  }

  function updateResume(fileData) {
    setPortfolio((current) => ({
      ...current,
      resume: fileData,
    }));
  }

  function updateImage(fileUrl) {
    setPortfolio((current) => ({
      ...current,
      personal: {
        ...current.personal,
        image: fileUrl,
      },
    }));
  }

  function updateCurrentStatus(field, value) {
    setPortfolio((current) => ({
      ...current,
      currentStatus: {
        ...current.currentStatus,
        [field]:
          field === "tags"
            ? value
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
            : value,
      },
    }));
  }

  function addSkill(category, skill) {
    setPortfolio((current) => ({
      ...current,
      skills: {
        ...current.skills,
        [category]: [...(current.skills[category] || []), skill],
      },
    }));
  }

  function updateSkill(category, index, skill) {
    setPortfolio((current) => ({
      ...current,
      skills: {
        ...current.skills,
        [category]: current.skills[category].map((item, itemIndex) =>
          itemIndex === index ? skill : item
        ),
      },
    }));
  }

  function removeSkill(category, index) {
    setPortfolio((current) => ({
      ...current,
      skills: {
        ...current.skills,
        [category]: current.skills[category].filter((_, itemIndex) => itemIndex !== index),
      },
    }));
  }

  function addProject(project) {
    setPortfolio((current) => ({
      ...current,
      customProjects: [
        {
          id: crypto.randomUUID(),
          ...project,
          techStack: project.techStack
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        },
        ...current.customProjects,
      ],
    }));
  }

  function updateProject(projectId, nextProject) {
    setPortfolio((current) => ({
      ...current,
      customProjects: current.customProjects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              ...nextProject,
              techStack: Array.isArray(nextProject.techStack)
                ? nextProject.techStack
                : nextProject.techStack
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
            }
          : project
      ),
    }));
  }

  function removeProject(projectId) {
    setPortfolio((current) => ({
      ...current,
      customProjects: current.customProjects.filter((project) => project.id !== projectId),
    }));
  }

  function login(password) {
    const expected = import.meta.env.VITE_ADMIN_PASSWORD || "changeme123";

    if (password === expected) {
      setIsAdmin(true);
      return true;
    }

    return false;
  }

  function logout() {
    setIsAdmin(false);
  }

  function resetPortfolio() {
    setPortfolio(defaultProfile);
  }

  return {
    portfolio,
    theme,
    setTheme,
    isAdmin,
    login,
    logout,
    allProjects,
    githubStatus,
    updatePersonal,
    updateSocial,
    updateGithubUsername,
    updateSummary,
    updateResume,
    updateImage,
    updateCurrentStatus,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    resetPortfolio,
  };
}
