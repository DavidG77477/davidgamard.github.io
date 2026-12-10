const projectAssets = {
  insurellm: {
    illustration: ["insurellm.png", "Illustrated shield for the Insurellm project"],
    stack: [["python", "Python"], ["openai", "OpenAI"], ["chroma", "Chroma"], ["litellm", "LiteLLM"], ["gradio", "Gradio"], ["pydantic", "Pydantic"]],
  },
  "deep-research": {
    illustration: ["deep-research.png", "Illustrated magnifying glass for Deep Research"],
    stack: [["python", "Python"], ["openai", "OpenAI Agents SDK"], ["gradio", "Gradio"], ["pydantic", "Pydantic"], [null, "Requests"]],
  },
  sidekick: {
    illustration: ["sidekick.png", "Illustrated human and assistant for LangGraph Sidekick"],
    stack: [["python", "Python"], ["langchain", "LangChain"], ["langgraph", "LangGraph"], ["modelcontextprotocol", "MCP"], ["openai", "OpenAI"]],
  },
  market: {
    illustration: ["market-simulation.png", "Illustrated market stall for Market Simulation"],
    stack: [["python", "Python"], ["modelcontextprotocol", "MCP · FastMCP"], ["openai", "OpenAI Agents SDK"], ["gradio", "Gradio"], ["pandas", "Pandas"], ["plotly", "Plotly"]],
  },
  price: {
    illustration: ["price-finder.png", "Illustrated price tag for The Price Is Right"],
    stack: [["python", "Python"], ["openai", "OpenAI"], ["chroma", "Chroma"], ["litellm", "LiteLLM"], ["numpy", "NumPy"], ["pandas", "Pandas"], ["plotly", "Plotly"], ["scikitlearn", "scikit-learn"], ["modal", "Modal"], ["gradio", "Gradio"], ["pydantic", "Pydantic"]],
  },
  airline: {
    illustration: ["airline-assistant.png", "Illustrated airplane for Airline Assistant"],
    stack: [["python", "Python"], ["openai", "OpenAI"], ["gradio", "Gradio"], ["sqlite", "SQLite"]],
  },
  twin: {
    illustration: ["digital-twin.png", "Illustrated profile card for Professional AI Twin"],
    stack: [["python", "Python"], ["openai", "OpenAI"], ["gradio", "Gradio"], [null, "Requests"]],
  },
};

const stackSkills = {
  ai: [
    ["OpenAI", "openai"], ["Anthropic", "anthropic"], ["Gemini", "googlegemini"], ["Hugging Face", "huggingface"],
    ["LangChain", "langchain"], ["RAG", null, "R"], ["Fine-tuning", null, "FT"], ["PEFT", null, "P"],
    ["LoRA", null, "L"], ["QLoRA", null, "QL"], ["Embeddings", null, "E"], ["Vector search", null, "VS"],
    ["Hybrid search", null, "HS"], ["OCR", null, "O"], ["LLM evaluation", null, "EV"],
  ],
  agents: [
    ["OpenAI Agents SDK", "openai"], ["CrewAI", "crewai"], ["LangGraph", "langgraph"], ["AutoGen", "microsoft"],
    ["Google ADK", "googlecloud"], ["PydanticAI", "pydantic"], ["MCP", "modelcontextprotocol"],
    ["Tool calling", null, "TC"], ["Multi-agent systems", null, "MA"],
  ],
  engineering: [
    ["Python", "python"], ["SQL", null, "SQL"], ["FastAPI", "fastapi"], ["REST APIs", null, "API"],
    ["Docker", "docker"], ["Git", "git"], ["CI/CD", null, "CI"], ["GitHub Actions", "githubactions"],
    ["Automated testing", null, "QA"],
  ],
  cloud: [
    ["AWS", "amazonwebservices"], ["Bedrock", "amazonwebservices"], ["SageMaker", "amazonwebservices"], ["Lambda", "amazonwebservices"],
    ["App Runner", "amazonwebservices"], ["CloudWatch", "amazonwebservices"], ["GCP", "googlecloud"], ["Azure", "azure"],
    ["Vercel", "vercel"], ["MLflow", "mlflow"], ["Langfuse", "langfuse"], ["Terraform", "terraform"],
    ["MLOps", null, "ML"],
  ],
  data: [
    ["Airflow", "apacheairflow"], ["dbt", "dbt"], ["Snowflake", "snowflake"], ["PostgreSQL", "postgresql"],
    ["Pandas", "pandas"], ["ETL/ELT", null, "ETL"], ["Dimensional modeling", null, "DM"],
    ["Data quality", null, "DQ"], ["Power BI", "powerbi"], ["Tableau", "tableau"], ["Excel", "excel"],
  ],
};

const localLogoSlugs = new Set([
  "python", "openai", "chroma", "litellm", "gradio", "pydantic", "langchain", "langgraph",
  "modelcontextprotocol", "pandas", "plotly", "numpy", "scikitlearn", "modal", "sqlite",
  "anthropic", "googlegemini", "huggingface", "crewai", "googlecloud", "fastapi", "docker", "git",
  "githubactions", "amazonwebservices", "azure", "vercel", "mlflow", "terraform", "apacheairflow", "snowflake",
  "postgresql", "dbt", "langfuse", "tableau", "powerbi", "excel", "microsoft",
]);

function shortMark(label, abbreviation) {
  if (abbreviation) return abbreviation;
  return label.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

document.querySelectorAll(".stack-group[data-stack-group]").forEach((group) => {
  const skills = stackSkills[group.dataset.stackGroup] || [];
  const list = group.querySelector(".stack-pills");
  skills.forEach(([label, slug, abbreviation]) => {
    const pill = document.createElement("span");
    pill.className = "stack-pill";

    const hasLogo = Boolean(slug && localLogoSlugs.has(slug));
    const mark = document.createElement(hasLogo ? "img" : "span");
    if (hasLogo) {
      mark.className = "stack-logo";
      mark.alt = "";
      mark.loading = "lazy";
      mark.src = `stack-logos/${slug}.svg`;
      mark.onerror = () => {
        const fallback = document.createElement("span");
        fallback.className = "stack-glyph";
        fallback.setAttribute("aria-hidden", "true");
        fallback.textContent = shortMark(label, abbreviation);
        mark.replaceWith(fallback);
      };
    } else {
      mark.className = "stack-glyph";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = shortMark(label, abbreviation);
    }

    const name = document.createElement("span");
    name.textContent = label;
    pill.append(mark, name);
    list.append(pill);
  });
});

const marqueeTrack = document.querySelector(".stack-marquee-track");
if (marqueeTrack) {
  const marqueeSkills = [
    ["Python", "python"], ["OpenAI", "openai"], ["Anthropic", "anthropic"], ["Hugging Face", "huggingface"],
    ["LangChain", "langchain"], ["LangGraph", "langgraph"], ["FastAPI", "fastapi"], ["AWS", "amazonwebservices"],
    ["Azure", "azure"], ["Pandas", "pandas"], ["PostgreSQL", "postgresql"], ["Docker", "docker"],
  ];

  const makeSet = (duplicate = false) => {
    const set = document.createElement("div");
    set.className = "stack-marquee-set";
    if (duplicate) set.setAttribute("aria-hidden", "true");
    marqueeSkills.forEach(([label, slug]) => {
      const chip = document.createElement("span");
      chip.className = "stack-marquee-chip";
      const logo = document.createElement("img");
      logo.src = `stack-logos/${slug}.svg`;
      logo.alt = "";
      const name = document.createElement("span");
      name.textContent = label;
      chip.append(logo, name);
      set.append(chip);
    });
    return set;
  };

  marqueeTrack.append(makeSet(), makeSet(true));
}

document.querySelectorAll(".project[data-project]").forEach((project) => {
  const assets = projectAssets[project.dataset.project];
  if (!assets) return;

  const [src, alt] = assets.illustration;
  const illustration = document.createElement("img");
  illustration.className = "project-illustration";
  illustration.src = `illustrations/${src}`;
  illustration.alt = alt;
  project.querySelector(".project-mark").append(illustration);

  const techList = project.querySelector(".tech-list");
  assets.stack.forEach(([slug, label]) => {
    const badge = document.createElement("span");
    badge.className = "stack-badge";
    if (slug) {
      const icon = document.createElement("img");
      icon.src = `stack-logos/${slug}.svg`;
      icon.alt = "";
      icon.loading = "lazy";
      badge.append(icon);
    } else {
      badge.classList.add("text-only");
    }
    const name = document.createElement("span");
    name.textContent = label;
    badge.append(name);
    techList.append(badge);
  });
});
