const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

function renderRepository(repository) {
  const item = document.createElement("li");
  item.className = "repository-card";

  const heading = document.createElement("h3");
  const link = document.createElement("a");
  link.href = repository.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = repository.name;
  heading.append(link);

  const description = document.createElement("p");
  description.textContent = repository.description;

  const details = document.createElement("div");
  details.className = "repository-details";

  if (repository.language) {
    const language = document.createElement("span");
    language.textContent = repository.language;
    details.append(language);
  }

  if (Number.isFinite(repository.stars)) {
    const stars = document.createElement("span");
    stars.textContent = `${repository.stars.toLocaleString()} stars`;
    details.append(stars);
  }

  item.append(heading, description, details);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    repositoryList.replaceChildren(...repositories.map(renderRepository));
    statusMessage.textContent = repositories.length
      ? `${repositories.length} repositories`
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    statusMessage.textContent = "Could not load repositories. Please try again later.";
  }
}

loadRepositories();
