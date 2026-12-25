(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const storedArchivedProjects = window.ARCHIVED_PORTFOLIO_PROJECTS || [];
  const archivedProjects = storedArchivedProjects.filter((project) => !project.siteHidden);
  const allProjects = [...projects, ...archivedProjects].filter(
    (project, index, source) => source.findIndex((item) => item.id === project.id) === index
  );
  const words = window.ARCHITECTURE_WORDS || [];
  const optimizedImages = window.PORTFOLIO_OPTIMIZED_IMAGES || {};
  const imageDimensions = window.PORTFOLIO_IMAGE_DIMENSIONS || {};
  const selectedCollections = window.SELECTED_COLLECTIONS || {};
  const selectedCollectionOrder = ["drawings", "models", "photography", "sketchbook", "renderings"];
  const showSelectedSection = true;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const catalogueProjects = [...projects, ...archivedProjects.filter(p => p.showInWorkCatalogue)];
  const allWorkProjects = window.portfolioWorkList(catalogueProjects);
  const archiveWorkProjects = window.portfolioWorkList(catalogueProjects, true);
  const workCategoryOrder = ["Academic", "Professional"];
  const recruiterKeywords = [
    "Andrew Wheat",
    "Cornell Architecture",
    "Cornell University Architecture",
    "Cornell B.Arch",
    "Bachelor of Architecture",
    "architecture portfolio",
    "architecture student portfolio",
    "architectural intern",
    "sustainable design",
    "public architecture",
    "civic architecture",
    "materiality",
    "environmental systems",
    "architectural representation",
    "physical modeling",
    "Rhino",
    "Revit",
    "Grasshopper",
    "ClimateStudio",
    "Enscape",
    "V-Ray",
    "InDesign",
    "Illustrator",
    "Photoshop"
  ];

  redirectLegacyUrls();
  renderPrimaryNavigation();
  syncPrimaryNavigationState();

  function renderPrimaryNavigation() {
    const availableSelectedCollections = showSelectedSection
      ? selectedCollectionOrder.filter(
          (collection) =>
            Array.isArray(selectedCollections[collection]) && selectedCollections[collection].length > 0
        )
      : [];
    document.querySelectorAll(".site-nav").forEach((nav) => {
      nav.innerHTML = `
        <div class="nav-folder nav-folder--work">
          <a class="nav-primary-link nav-folder-trigger" data-nav-page="projects" data-nav-section="work" href="/work/" aria-expanded="false">projects</a>
          <div class="nav-dropdown" aria-label="Project filters">
            <a class="nav-dropdown-link" data-work-category="all" href="/work/">all</a>
            <a class="nav-dropdown-link" data-work-category="academic" href="/work/?category=academic">academic</a>
            <a class="nav-dropdown-link" data-work-category="professional" href="/work/?category=professional">professional</a>
            <a class="nav-dropdown-link" data-work-category="archive" href="/work/?category=archive">archive</a>
          </div>
        </div>
        <div class="nav-folder nav-folder--selected">
          <a class="nav-primary-link nav-folder-trigger" data-nav-page="index" data-nav-section="selected" href="/selected/drawings/" aria-expanded="false">index</a>
          <div class="nav-dropdown" aria-label="Index collections">
            ${availableSelectedCollections
              .map(
                (collection) =>
                  `<a class="nav-dropdown-link" data-selected-category="${escapeHtml(collection)}" href="/selected/${escapeHtml(collection)}/">${escapeHtml(collection)}</a>`
              )
              .join("")}
          </div>
        </div>
        <a class="nav-primary-link" data-nav-page="about" href="/about/">about</a>
        <a class="nav-primary-link" data-nav-page="contact" href="/contact/">contact</a>
      `;
      initNavigationFolders(nav);
    });
  }

  function setNavigationFolderOpen(folder, isOpen) {
    folder.classList.toggle("is-open", isOpen);
    folder.querySelector(".nav-folder-trigger")?.setAttribute("aria-expanded", String(isOpen));
  }

  function closeNavigationFolders(root = document) {
    root.querySelectorAll(".nav-folder.is-open").forEach((folder) => {
      setNavigationFolderOpen(folder, false);
    });
  }

  function initNavigationFolders(nav) {
    nav.querySelectorAll(".nav-folder").forEach((folder, index) => {
      const trigger = folder.querySelector(".nav-folder-trigger");
      if (!trigger) return;
      const dropdown = folder.querySelector(".nav-dropdown");
      if (dropdown) {
        dropdown.id = `navigation-${trigger.dataset.navSection || index}`;
        trigger.setAttribute("aria-controls", dropdown.id);
        trigger.removeAttribute("aria-haspopup");
      }
      trigger.addEventListener("click", (event) => {
        if (!window.matchMedia("(max-width: 900px)").matches) return;
        const shouldOpen = !folder.classList.contains("is-open");
        event.preventDefault();
        event.stopPropagation();
        closeNavigationFolders(nav);
        if (shouldOpen) setNavigationFolderOpen(folder, true);
      });
      trigger.addEventListener("keydown", (event) => {
        if (event.key !== " " || !window.matchMedia("(max-width: 900px)").matches) return;
        event.preventDefault();
        trigger.click();
      });
    });
  }

  document.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest(".nav-folder")) return;
    closeNavigationFolders();
  });

  function syncPrimaryNavigationState() {
    const page = document.body?.dataset.page || "";
    const activePage = page === "selected"
      ? "index"
      : page === "work" || page === "project"
        ? "projects"
        : page === "about" || page === "contact"
          ? page
          : "";

    document.querySelectorAll(".site-nav [data-nav-page]").forEach((link) => {
      if (activePage && link.dataset.navPage === activePage) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const selectedCategory = page === "selected" ? selectedCollectionFromLocation() : "";
    document.querySelectorAll(".site-nav [data-selected-category]").forEach((link) => {
      link.toggleAttribute("aria-current", Boolean(selectedCategory && link.dataset.selectedCategory === selectedCategory));
    });

    const requestedWorkCategory = new URLSearchParams(window.location.search).get("category");
    const activeWorkCategory = ["academic", "professional", "archive"].includes(
      String(requestedWorkCategory || "").toLowerCase()
    )
      ? String(requestedWorkCategory).toLowerCase()
      : "all";
    document.querySelectorAll(".site-nav [data-work-category]").forEach((link) => {
      link.toggleAttribute("aria-current", page === "work" && link.dataset.workCategory === activeWorkCategory);
    });
  }

  function initSelectedPage() {
    const shell = document.querySelector("[data-selected-shell]");
    if (!shell) return;
    if (!showSelectedSection) {
      window.location.replace("/work/");
      return;
    }

    const collections = new Set(selectedCollectionOrder);
    const requestedCollection = selectedCollectionFromLocation();
    const collection = collections.has(requestedCollection) ? requestedCollection : "";
    const label = collection || "selected";
    const title = shell.querySelector("[data-selected-title]");
    const status = shell.querySelector("[data-selected-status]");
    const canvas = shell.querySelector("[data-selected-canvas]");
    const items = collection ? selectedCollections[collection] || [] : [];
    const curatedLayouts = {
      drawings: [
        { key: "hunters-point-section-perspective", row: 1, col: 1, span: 22, offset: "0px", max: "1580px", align: "start" },
        { key: "curanto-cookhouse-exploded-axon", row: 25, col: 12, span: 13, offset: "0px", max: "1050px", align: "end" },
        { key: "enfield-food-pantry-transverse-section", row: 43, col: 6, span: 19, offset: "0px", max: "1400px", align: "end" },
        { key: "wood-street-pool-envelope-detail-section", row: 61, col: 1, span: 13, offset: "0px", max: "950px", align: "start" },
        { key: "enfield-food-pantry-envelope-detail-section", row: 78, col: 12, span: 13, offset: "0px", max: "960px", align: "end" },
        { key: "wood-street-pool-short-section", row: 101, col: 2, span: 22, offset: "0px", max: "1580px", align: "start" },
        { key: "enfield-food-pantry-chapel-longitudinal-section", row: 115, col: 6, span: 19, offset: "0px", max: "1350px", align: "end" },
        { key: "hunters-point-long-site-section", row: 128, col: 1, span: 23, offset: "0px", max: "1660px", align: "start" },
        { key: "enfield-food-pantry-main-building-longitudinal-section", row: 140, col: 3, span: 21, offset: "0px", max: "1520px", align: "end" },
        { key: "wood-street-pool-long-elevation", row: 152, col: 1, span: 23, offset: "0px", max: "1660px", align: "start" },
        { key: "union-square-transverse", row: 171, col: 4, span: 20, offset: "0px", max: "1460px", align: "end" }
      ],
      models: [
        {
          key: "andrew-wheat-ajw288-problem-03c-final-model-15",
          row: 1,
          col: 2,
          span: 12,
          offset: "0px",
          max: "860px",
          align: "start"
        },
        { key: "work-cover-photo", row: 19, col: 13, span: 12, offset: "0px", max: "860px", align: "end" },
        { key: "3x6a0205", row: 37, col: 3, span: 12, offset: "0px", max: "860px", align: "start" },
        {
          key: "1",
          row: 49,
          col: 13,
          span: 12,
          offset: "0px",
          max: "860px",
          align: "end"
        },
        { key: "main-hero-shot", row: 62, col: 2, span: 12, offset: "0px", max: "860px", align: "start" },
        { key: "model-01-cropped", row: 78, col: 13, span: 12, offset: "0px", max: "860px", align: "end" },
        {
          key: "model-front-view-shot-03-reduced",
          row: 98,
          col: 3,
          span: 12,
          offset: "0px",
          max: "860px",
          align: "start"
        },
        { key: "model-full-shot", row: 113, col: 13, span: 12, offset: "0px", max: "860px", align: "end" },
        { key: "do4a0315", row: 128, col: 2, span: 12, offset: "0px", max: "860px", align: "start" },
        {
          key: "3x6a0280-cropped-smaller",
          row: 147,
          col: 13,
          span: 12,
          offset: "0px",
          max: "860px",
          align: "end"
        },
        {
          key: "andrew-wheat-ajw288-01b-study-model-1",
          row: 164,
          col: 3,
          span: 12,
          offset: "0px",
          max: "860px",
          align: "start"
        },
        {
          key: "speculative-circulation-model",
          row: 182,
          col: 13,
          span: 12,
          offset: "0px",
          max: "860px",
          align: "end"
        },
        { key: "hero-2", row: 207, col: 2, span: 12, offset: "0px", max: "860px", align: "start" },
        { key: "union-square-section-model", row: 225, col: 13, span: 12, offset: "0px", max: "860px", align: "end" }
      ],
      photography: [
        { key: "img-2793-2", row: 1, col: 2, span: 18, offset: "0px", max: "1240px", align: "start" },
        { key: "img-2778", row: 19, col: 14, span: 10, offset: "0px", max: "700px", align: "end" },
        { key: "img-2697", row: 38, col: 16, span: 9, offset: "0px", max: "660px", align: "end" },
        { key: "img-2273", row: 43, col: 1, span: 13, offset: "0px", max: "900px", align: "start" },
        { key: "img-2623", row: 61, col: 11, span: 14, offset: "0px", max: "980px", align: "end" },
        { key: "ajw288-andrew-wheat-week-12-image-9", row: 82, col: 7, span: 12, offset: "0px", max: "840px", align: "start" },
        { key: "img-2003", row: 103, col: 15, span: 10, offset: "0px", max: "700px", align: "end" },
        { key: "img-0915", row: 108, col: 1, span: 11, offset: "0px", max: "760px", align: "start" },
        { key: "img-9549", row: 126, col: 14, span: 11, offset: "0px", max: "760px", align: "end" },
        { key: "img-0767", row: 145, col: 13, span: 12, offset: "0px", max: "840px", align: "end" },
        { key: "img-1590", row: 164, col: 1, span: 17, offset: "0px", max: "1180px", align: "start" }
      ],
      sketchbook: [
        { key: "mcny-hall", row: 1, col: 2, span: 9, offset: "0px", max: "610px", align: "start" },
        { key: "mcny-spine", row: 5, col: 12, span: 13, offset: "0px", max: "920px", align: "end" },
        { key: "mcny-park-path", row: 16, col: 16, span: 9, offset: "0px", max: "610px", align: "end" },
        { key: "img-9544", row: 19, col: 1, span: 14, offset: "0px", max: "1080px", align: "start" },
        { key: "img-9546", row: 33, col: 17, span: 8, offset: "0px", max: "680px", align: "end" },
        { key: "img-9680", row: 48, col: 2, span: 13, offset: "0px", max: "920px", align: "start" },
        { key: "img-9554", row: 59, col: 15, span: 10, offset: "0px", max: "780px", align: "end" },
        { key: "img-9682", row: 73, col: 1, span: 15, offset: "0px", max: "1020px", align: "start" },
        { key: "img-9683", row: 86, col: 12, span: 13, offset: "0px", max: "920px", align: "end" },
        { key: "img-9684", row: 103, col: 2, span: 14, offset: "0px", max: "980px", align: "start" },
        { key: "img-9686", row: 116, col: 15, span: 10, offset: "0px", max: "760px", align: "end" }
      ],
      renderings: [
        {
          key: "updated-pantry-interior",
          row: 1,
          col: 2,
          span: 13,
          offset: "0px",
          max: "920px",
          align: "start"
        },
        {
          key: "andrew-wheat-ajw288-03c-exterior-render-02",
          row: 19,
          col: 12,
          span: 13,
          offset: "0px",
          max: "920px",
          align: "end"
        },
        {
          key: "andrew-wheat-ajw288-03c-interior-render",
          row: 37,
          col: 3,
          span: 13,
          offset: "0px",
          max: "920px",
          align: "start"
        },
        { key: "hero", row: 57, col: 1, span: 13, offset: "0px", max: "920px", align: "start" },
        { key: "corridor-render", row: 71, col: 12, span: 13, offset: "0px", max: "920px", align: "end" },
        { key: "market-render", row: 91, col: 4, span: 13, offset: "0px", max: "920px", align: "start" },
        { key: "hero-2", row: 108, col: 12, span: 13, offset: "0px", max: "920px", align: "end" },
        { key: "hero-2-pool", row: 124, col: 2, span: 13, offset: "0px", max: "920px", align: "start" },
        { key: "zoomed-out-render-final-edited-tall", row: 145, col: 12, span: 13, offset: "0px", max: "920px", align: "end" }
      ]
    };

    document.body.dataset.selectedCollection = collection || "selected";
    if (title) title.textContent = label;
    if (status) {
      status.textContent = items.length
        ? `${label} collection with ${items.length} selected images.`
        : `${label} collection is ready for future image curation.`;
    }
    if (canvas) canvas.setAttribute("aria-label", `${label} collection`);
    document.title = `${label.charAt(0).toUpperCase()}${label.slice(1)} | Andrew Wheat`;

    if (canvas && items.length) {
      const curated = curatedLayouts[collection] || [];
      const itemByKey = new Map(items.map((item) => [item.key, item]));
      const arrangedItems = curated
        .map((layout) => {
          const item = itemByKey.get(layout.key);
          return item ? { item, layout } : null;
        })
        .filter(Boolean);
      const arrangedKeys = new Set(arrangedItems.map(({ item }) => item.key));
      const fallbackSlots = [
        { col: 2, span: 11, offset: "0px", max: "820px", align: "start" },
        { col: 15, span: 9, offset: "0px", max: "760px", align: "end" },
        { col: 5, span: 14, offset: "0px", max: "980px", align: "start" }
      ];
      const fallbackStartRow = Math.max(0, ...curated.map((layout) => layout.row)) + 20;
      items
        .filter((item) => !arrangedKeys.has(item.key))
        .forEach((item, index) => {
          const slot = fallbackSlots[index % fallbackSlots.length];
          arrangedItems.push({
            item,
            layout: {
              ...slot,
              row: fallbackStartRow + index * 20
            }
          });
        });
      canvas.classList.remove("selected-crawl-list");
      canvas.classList.add("has-items");
      canvas.innerHTML = arrangedItems
        .map(({ item, layout }, index) => {
          const itemDescription =
            item.captionTitle ||
            (collection === "photography" && item.location
              ? `Photograph at ${item.location}`
              : item.title || label);
          const cameraLine =
            collection === "photography" ? formatPhotographyCameraLine(item.camera) : "";
          const locationLine =
            collection === "photography" ? String(item.location || "").trim() : "";
          const photographyCaption =
            locationLine || cameraLine
              ? `<figcaption class="selected-camera-meta">
                  ${
                    locationLine
                      ? `<span class="selected-photo-location">${escapeHtml(locationLine)}</span>`
                      : ""
                  }
                  ${cameraLine ? `<span>${escapeHtml(cameraLine)}</span>` : ""}
                </figcaption>`
              : "";
          const exhibitCaption =
            (collection === "drawings" || collection === "models" || collection === "renderings") &&
            (item.captionTitle || item.materials || item.production)
              ? `<figcaption class="${
                  collection === "models"
                    ? "selected-model-meta"
                    : collection === "drawings"
                      ? "selected-drawing-meta"
                      : "selected-rendering-meta"
                }">
                  ${
                    item.captionTitle
                      ? collection === "models"
                        ? `<strong>${escapeHtml(item.captionTitle)}</strong>`
                        : `<span class="selected-exhibit-title">${escapeHtml(
                            item.captionTitle
                          )}</span>`
                      : ""
                  }
                  ${
                    item.materials || item.production
                      ? `<span>${escapeHtml(item.materials || item.production)}</span>`
                      : ""
                  }
                </figcaption>`
              : "";
          return `
            <figure
              class="selected-image-card"
              data-selected-key="${escapeHtml(item.key)}"
              style="
                --selected-grid-row: ${layout.row};
                --selected-column-start: ${layout.col};
                --selected-column-span: ${layout.span};
                --selected-offset-y: ${layout.offset};
                --selected-card-max: ${layout.max};
                --selected-card-align: ${layout.align};
              "
            >
              <img
                src="${escapeHtml(item.src)}"
                alt="${escapeHtml(itemDescription)} by Andrew Wheat"
                width="${Number(item.width) || 1}"
                height="${Number(item.height) || 1}"
                ${index === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'}
                decoding="async"
              >
              ${
                photographyCaption || exhibitCaption
              }
            </figure>
          `;
        })
        .join("");
    }
  }

  function formatPhotographyCameraLine(camera) {
    if (!camera || typeof camera !== "object") return "";

    const make = String(camera.make || "").trim();
    const model = String(camera.model || "").trim();
    const cameraName =
      model && make && !model.toLowerCase().startsWith(make.toLowerCase())
        ? `${make} ${model}`
        : model || make;
    const parts = [cameraName, String(camera.lens || "").trim()].filter(Boolean);
    const focalLength = Number(camera.focalLength);
    const exposureTime = Number(camera.exposureTime);
    const fNumber = Number(camera.fNumber);
    const iso = Number(camera.iso);

    if (Number.isFinite(focalLength) && focalLength > 0) {
      parts.push(`${Number(focalLength.toFixed(1))} mm`);
    }
    if (Number.isFinite(exposureTime) && exposureTime > 0) {
      parts.push(
        exposureTime < 1
          ? `1/${Math.max(1, Math.round(1 / exposureTime))} s`
          : `${Number(exposureTime.toFixed(1))} s`
      );
    }
    if (Number.isFinite(fNumber) && fNumber > 0) {
      parts.push(`ƒ/${Number(fNumber.toFixed(1))}`);
    }
    if (Number.isFinite(iso) && iso > 0) {
      parts.push(`ISO ${Math.round(iso)}`);
    }

    return parts.join(" · ");
  }

  function redirectLegacyUrls() {
    if (window.location.protocol === "file:") return;
    const url = new URL(window.location.href);
    const legacyRoutes = {
      "/index.html": "/",
      "/work.html": "/work/",
      "/about.html": "/about/",
      "/contact.html": "/contact/",
      "/selected/index.html": "/selected/"
    };
    let cleanPath = legacyRoutes[url.pathname];

    const selectedIndexMatch = url.pathname.match(
      /^\/selected\/(drawings|models|photography|sketchbook|renderings)\/index\.html$/
    );
    if (selectedIndexMatch) {
      cleanPath = `/selected/${selectedIndexMatch[1]}/`;
    }

    const legacySelectedCollection = url.searchParams.get("collection") || "";
    if (
      ["/selected/", "/selected/index.html"].includes(url.pathname) &&
      selectedCollectionOrder.includes(legacySelectedCollection)
    ) {
      cleanPath = `/selected/${legacySelectedCollection}/`;
      url.searchParams.delete("collection");
    }

    if (url.pathname === "/project.html") {
      const id = canonicalProjectId(url.searchParams.get("id") || "");
      if (id && allProjects.some((project) => project.id === id)) {
        cleanPath = projectUrl(id);
        url.searchParams.delete("id");
      } else {
        cleanPath = id ? "/project/not-found/" : "/work/";
        url.searchParams.delete("id");
      }
    }

    if (url.pathname === "/project/") {
      cleanPath = "/work/";
    }

    if (!cleanPath) return;
    const canonicalUrl = `${url.origin}${cleanPath}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    const cleanUrl = `${url.origin}${cleanPath}${url.search}${url.hash}`;
    window.location.replace(cleanUrl);
  }

  function selectedCollectionFromLocation() {
    const pathMatch = window.location.pathname.match(
      /^\/selected\/(drawings|models|photography|sketchbook|renderings)\/(?:index\.html)?$/
    );
    if (pathMatch && selectedCollectionOrder.includes(pathMatch[1])) {
      return pathMatch[1];
    }
    const queryCollection = new URLSearchParams(window.location.search).get("collection") || "";
    return selectedCollectionOrder.includes(queryCollection) ? queryCollection : "";
  }

  const projectSeo = {
    "ncsu-cates-west": {
      title: "NC State Cates West Development | Andrew Wheat",
      description: "Professional physical model planning, preparation, fabrication, and photography by Andrew Wheat for Mithun's NC State Cates West Development.",
      keywords: ["Mithun", "Andropogon", "NC State", "Cates West", "professional architecture work", "landscape architecture", "physical model", "laser-cut basswood", "acrylic model", "model making", "model photography"]
    },
    "hunters-point": {
      title: "Hunter's Point Cooperative Housing | Andrew Wheat",
      description: "Cooperative housing project by Andrew Wheat focused on shared production, public exchange, circulation, workshops, housing, and civic life in Hunters Point.",
      keywords: ["cooperative housing", "public exchange", "housing", "production", "circulation", "community design"]
    },
    "wood-street-pool": {
      title: "Wood Street Pool | Andrew Wheat",
      description: "Public natatorium and civic landscape project by Andrew Wheat, integrating community recreation, water systems, planted roofs, geothermal strategies, and mass timber architecture.",
      image: "assets/images/Projects/Wood Street Pool/hero.png",
      imageAlt: "Exterior rendering of Wood Street Pool beside planted terraces and a public path",
      keywords: ["public natatorium", "water systems", "planted roofs", "geothermal strategies", "mass timber", "civic landscape"]
    },
    "enfield-food-pantry": {
      title: "Enfield Food Pantry | Andrew Wheat",
      description: "Architecture project by Andrew Wheat focused on food access, civic gathering, environmental performance, materiality, and community infrastructure.",
      keywords: ["food access", "civic gathering", "environmental performance", "community infrastructure", "food systems"]
    },
    "deconstruct-reconfigure": {
      title: "[de]construct + [re]configure | Andrew Wheat",
      description: "Produce stand and material reuse project by Andrew Wheat exploring assembly, disassembly, reuse, public exchange, and community food infrastructure.",
      keywords: ["produce stand", "material reuse", "assembly", "disassembly", "public exchange", "community food infrastructure"]
    },
    "borinquen-healing-center": {
      title: "Borinquen Center | Andrew Wheat",
      description: "Architecture project by Andrew Wheat focused on care, recovery, public space, material atmosphere, and community health.",
      keywords: ["care", "recovery", "public space", "material atmosphere", "community health"]
    },
    "a-chair-is-a-toy": {
      title: "A Chair is a Toy! | Andrew Wheat",
      description: "Furniture and design study by Andrew Wheat exploring play, use, structure, and the boundary between object and architecture.",
      keywords: ["furniture design", "play", "use", "structure", "object design"]
    },
    "design-district-canteen": {
      title: "Design District Canteen | Andrew Wheat",
      description: "Architecture project by Andrew Wheat focused on food, gathering, structure, materiality, and public interior space.",
      keywords: ["food hall", "gathering", "structure", "materiality", "public interior"]
    },
    "curanto-cookhouse": {
      title: "Curanto Cookhouse | Andrew Wheat",
      description: "Architecture project by Andrew Wheat focused on cooking, ceremony, material assembly, landscape, and communal gathering.",
      keywords: ["cooking", "ceremony", "material assembly", "landscape", "communal gathering"]
    },
    "woven-pavilion": {
      title: "Woven Pavilion | Andrew Wheat",
      description: "Pavilion project by Andrew Wheat exploring enclosure, light, assembly, texture, and temporary public space.",
      keywords: ["pavilion", "enclosure", "light", "assembly", "texture", "temporary public space"]
    }
  };

  function planSvg(project, variant, options = {}) {
    const title = escapeHtml(project.title);
    const showTitle = options.showTitle !== false;
    const lines = {
      bar: '<rect x="16" y="30" width="168" height="42"/><line x1="45" y1="30" x2="45" y2="72"/><line x1="78" y1="30" x2="78" y2="72"/><line x1="121" y1="30" x2="121" y2="72"/><line x1="156" y1="30" x2="156" y2="72"/>',
      courtyard: '<rect x="24" y="16" width="152" height="88"/><rect x="70" y="38" width="60" height="42"/><line x1="24" y1="56" x2="70" y2="56"/><line x1="130" y1="56" x2="176" y2="56"/>',
      grid: '<rect x="20" y="20" width="160" height="84"/><line x1="20" y1="48" x2="180" y2="48"/><line x1="20" y1="76" x2="180" y2="76"/><line x1="60" y1="20" x2="60" y2="104"/><line x1="100" y1="20" x2="100" y2="104"/><line x1="140" y1="20" x2="140" y2="104"/>',
      cells: '<circle cx="55" cy="48" r="28"/><circle cx="100" cy="70" r="32"/><circle cx="145" cy="45" r="25"/><line x1="79" y1="60" x2="72" y2="58"/><line x1="126" y1="56" x2="119" y2="61"/>',
      frame: '<rect x="18" y="18" width="164" height="92"/><rect x="42" y="40" width="44" height="48"/><rect x="114" y="40" width="44" height="48"/><line x1="86" y1="64" x2="114" y2="64"/>',
      strata: '<path d="M12 86 C48 54, 72 102, 112 66 S166 38, 190 72"/><path d="M12 104 C48 72, 80 116, 116 86 S168 58, 190 90"/><path d="M12 68 C54 36, 82 84, 120 50 S166 22, 190 54"/>',
      archive: '<rect x="28" y="22" width="48" height="68"/><rect x="86" y="34" width="38" height="56"/><rect x="134" y="18" width="38" height="72"/><line x1="28" y1="104" x2="172" y2="104"/>',
      theater: '<path d="M26 96 C54 26, 146 26, 174 96"/><path d="M52 96 C74 50, 126 50, 148 96"/><line x1="100" y1="34" x2="100" y2="108"/><line x1="26" y1="96" x2="174" y2="96"/>',
      assembly: '<polygon points="34,26 92,26 92,74 34,74"/><polygon points="108,44 168,44 168,96 108,96"/><line x1="92" y1="52" x2="108" y2="62"/><line x1="92" y1="74" x2="108" y2="84"/>',
      porous: '<rect x="18" y="18" width="164" height="90"/><circle cx="58" cy="52" r="14"/><circle cx="105" cy="76" r="18"/><circle cx="145" cy="48" r="12"/><line x1="58" y1="66" x2="105" y2="58"/><line x1="119" y1="64" x2="145" y2="60"/>'
    };

    const svg = [
      '<svg viewBox="0 0 200 124" role="img" aria-label="Plan placeholder for ',
      title,
      '" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="1" y="1" width="198" height="122" fill="none"/>',
      '<g fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke">',
      lines[variant] || lines.grid,
      "</g>",
      showTitle
        ? '<text x="16" y="116" font-weight="700" font-size="8" fill="currentColor">'
        : "",
      showTitle ? title : "",
      showTitle ? "</text>" : "",
      "</svg>"
    ].join("");

    return svg;
  }

  function heroSvg(project, index, explicitImage = "") {
    const heroImage = explicitImage || project.heroImage || project.thumbnail;
    if (heroImage && !/\.pdf$/i.test(heroImage)) {
      const originalSrc = heroImage.includes("/") ? heroImage : `${project.imageBase || ""}${heroImage}`;
      const imageSrc = optimizedSrc(originalSrc);
      const dimensionAttrs = imageDimensionAttrs(imageSrc) || imageDimensionAttrs(originalSrc);
      return [
        '<article class="hero-slide hero-slide--image" aria-label="',
        escapeHtml(project.title),
        '">',
        '<img class="hero-image" src="',
        escapeHtml(encodeURI(imageSrc)),
        '" alt="',
        escapeHtml(projectImageAlt(project, heroImage, project.title)),
        '" loading="',
        index === 0 ? "eager" : "lazy",
        '" decoding="async"',
        dimensionAttrs,
        '>',
        "</article>"
      ].join("");
    }

    const variant = project.shape || "grid";
    const plan = planSvg(project, variant)
      .replace("<svg ", '<svg class="hero-plan" ')
      .replace('viewBox="0 0 200 124"', 'viewBox="0 0 200 124"');
    const rhythm = index % 2 === 0 ? "0deg" : "180deg";

    return [
      '<article class="hero-slide" style="--slide-rotation:',
      rhythm,
      '" aria-label="',
      escapeHtml(project.title),
      '">',
      '<div class="hero-slide-grid">',
      plan,
      plan,
      plan,
      plan,
      "</div>",
      "</article>"
    ].join("");
  }

  function renderHero() {
    const carousels = Array.from(document.querySelectorAll("[data-hero-carousel]"));
    if (!carousels.length) return;

    const byId = new Map(projects.map((project) => [project.id, project]));
    const orderedHeroEntries = [
      ["borinquen-healing-center", "Andrew Wheat_ajw288_Problem 03C_Final Model (15).png"],
      ["enfield-food-pantry", "Work Cover Photo.png"],
      ["wood-street-pool", "hero.png"],
      ["wood-street-pool", "hero 2 newer.png"]
    ];
    const slidesToRender = orderedHeroEntries
      .map(([id, image], index) => {
        const project = byId.get(id);
        return project ? heroSvg(project, index, image) : "";
      })
      .filter(Boolean);

    carousels.forEach((carousel) => {
      carousel.innerHTML = slidesToRender.join("");
      const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
      const images = Array.from(carousel.querySelectorAll(".hero-image"));
      let active = 0;

      function updateHeight() {
        const image = images[active];
        if (!image) return;
        const height = image.complete && image.naturalWidth
          ? (carousel.clientWidth / image.naturalWidth) * image.naturalHeight
          : image.getBoundingClientRect().height;
        if (height > 0) carousel.style.height = `${Math.ceil(height)}px`;
      }

      function setActive(next) {
        slides.forEach((slide, index) => slide.classList.toggle("active", index === next));
        active = next;
        updateHeight();
      }

      images.forEach((image) => {
        if (image.complete) return;
        image.addEventListener("load", updateHeight, { once: true });
      });

      setActive(0);
      window.addEventListener("resize", updateHeight, { passive: true });
      if (!reduceMotion && slides.length > 1) {
        let carouselTimer = null;
        const startCarousel = () => {
          if (carouselTimer) return;
          carouselTimer = window.setInterval(() => setActive((active + 1) % slides.length), 4600);
        };

        if (document.body.classList.contains("is-home-logo-intro-active")) {
          document.addEventListener("homeLogoIntroComplete", startCarousel, { once: true });
        } else {
          startCarousel();
        }
      }
    });
  }

  function renderWordMarquee() {
    const tracks = Array.from(document.querySelectorAll("[data-word-marquee]"));
    if (!tracks.length) return;
    const terms = words.length ? words : ["connection"];

    tracks.forEach((track, trackIndex) => {
      let offset = trackIndex * 3;
      const visibleCount = Math.min(Number.parseInt(track.dataset.visibleCount || "4", 10), terms.length);

      function visibleTerms() {
        return Array.from({ length: visibleCount }, (_, index) => terms[(offset + index) % terms.length]);
      }

      function renderTerms() {
        const tokens = visibleTerms().flatMap((word, index) =>
          index === visibleCount - 1
            ? [word]
            : [word, "+"]
        );
        track.innerHTML = tokens
          .map((token, index) =>
            `<span class="marquee-token" style="--token-index:${index}">${escapeHtml(token)}</span>`
          )
          .join("");

        window.requestAnimationFrame(() => {
          Array.from(track.querySelectorAll(".marquee-token")).forEach((token) => token.classList.add("is-visible"));
        });
      }

      renderTerms();

      if (reduceMotion || terms.length <= visibleCount) return;
      window.setInterval(() => {
        Array.from(track.querySelectorAll(".marquee-token")).forEach((token) => token.classList.remove("is-visible"));
        window.setTimeout(() => {
          offset = (offset + 1) % terms.length;
          renderTerms();
        }, 850);
      }, 6200 + trackIndex * 500);
    });
  }

  function initCustomCursor() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = document.createElement("div");
    cursor.className = "site-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);
    document.body.classList.add("has-custom-cursor");

    let pointerX = 0;
    let pointerY = 0;
    let pointerDown = false;
    let ticking = false;

    function scheduleMove() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        cursor.style.transform = `translate(${pointerX}px, ${pointerY}px) translate(-50%, -50%)`;
        ticking = false;
      });
    }

    function updateMode(target) {
      const element = target instanceof Element ? target : null;
      const isRotate = Boolean(element?.closest(".rotate-handle"));
      const isResize = Boolean(element?.closest(".resize-handle"));
      const interactiveElement = element?.closest(
        'a, button, [role="button"], select, input, textarea, .project-card, .project-thumb, .project-file-link, .project-lightbox-trigger'
      );
      const hasPointerCursor = element ? window.getComputedStyle(element).cursor === "pointer" : false;
      const isInteractive = Boolean(interactiveElement || hasPointerCursor);

      cursor.classList.toggle("is-rotate", isRotate);
      cursor.classList.toggle("is-resize", isResize && !isRotate);
      cursor.classList.toggle("is-active", pointerDown || (isInteractive && !isRotate && !isResize));
    }

    window.addEventListener("pointermove", (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursor.classList.add("is-visible");
      updateMode(event.target);
      scheduleMove();
    }, { passive: true });

    window.addEventListener("pointerdown", (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointerDown = true;
      updateMode(event.target);
    }, { passive: true });

    window.addEventListener("pointerup", (event) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointerDown = false;
      updateMode(event.target);
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-visible");
    });

    document.addEventListener("mouseenter", () => {
      cursor.classList.add("is-visible");
    });
  }

  function initMobileMenu() {
    document.querySelectorAll(".site-header").forEach((header) => {
      const nav = header.querySelector(".site-nav");
      if (!nav || header.querySelector(".menu-toggle")) return;

      const button = document.createElement("button");
      const navId = nav.id || `site-nav-${Math.random().toString(36).slice(2, 8)}`;
      nav.id = navId;
      button.className = "menu-toggle";
      button.type = "button";
      button.setAttribute("aria-label", "Open menu");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", navId);
      button.innerHTML = '<span></span><span></span>';
      header.insertBefore(button, nav);

      const mobile = window.matchMedia("(max-width: 900px)");
      const background = [...document.querySelectorAll("body > main, body > footer"), header.querySelector(".brand")].filter(Boolean);
      function setMenuOpen(isOpen, { restoreFocus = false } = {}) {
        isOpen = isOpen && mobile.matches;
        header.classList.toggle("is-menu-open", isOpen);
        document.body.classList.toggle("is-mobile-menu-open", isOpen);
        if (!isOpen) closeNavigationFolders(header);
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        nav.inert = mobile.matches && !isOpen;
        background.forEach((element) => { element.inert = isOpen; });
        if (!isOpen) nav.scrollTop = 0;
        if (restoreFocus) button.focus();
      }
      setMenuOpen(false);
      mobile.addEventListener("change", () => setMenuOpen(false));

      button.addEventListener("click", () => {
        setMenuOpen(!header.classList.contains("is-menu-open"));
      });

      nav.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest("a");
        if (!link) return;
        // Folder triggers only reveal their options on phones. Keeping them out
        // of the generic link-close path lets the selected parent stay fixed.
        if (mobile.matches && link.classList.contains("nav-folder-trigger")) return;
        setMenuOpen(false);
      });

      document.addEventListener("keydown", (event) => {
        if (!header.classList.contains("is-menu-open")) return;
        if (event.key === "Escape") {
          event.preventDefault();
          setMenuOpen(false, { restoreFocus: true });
        }
        if (event.key === "Tab") {
          const controls = [button, ...nav.querySelectorAll("a[href]")].filter(
            (element) => element.getClientRects().length && getComputedStyle(element).visibility !== "hidden"
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    });
  }

  function initHomeLogoIntro() {
    const intro = document.querySelector("[data-home-logo-intro]");
    if (!intro) return;

    let removed = false;
    let clearing = false;
    const cuts = Array.from(intro.querySelectorAll(".home-logo-cut"));
    const cutDelays = [260, 390, 520, 650, 780, 910, 1040, 1170, 1300, 1430];
    const finalLogoDelay = reduceMotion ? 1 : 1880;

    document.body.classList.add("is-home-logo-intro-active");

    cuts.forEach((cut) => {
      cut.style.opacity = "0";
    });

    if (reduceMotion) {
      cuts.forEach((cut) => {
        cut.style.opacity = "1";
      });
    } else {
      cuts.forEach((cut, index) => {
        window.setTimeout(() => {
          cut.style.opacity = "1";
        }, cutDelays[index] || cutDelays[cutDelays.length - 1]);
      });
    }

    window.setTimeout(() => {
      cuts.forEach((cut) => {
        cut.style.opacity = "1";
      });
      intro.classList.add("is-logo-complete");
    }, finalLogoDelay);

    const startClearing = () => {
      if (clearing) return;
      clearing = true;
      document.body.classList.add("is-home-logo-intro-clearing");
    };

    const removeIntro = () => {
      if (removed) return;
      removed = true;
      startClearing();
      document.body.classList.remove("is-home-logo-intro-active", "is-home-logo-intro-clearing");
      if (document.body.contains(intro)) intro.remove();
      document.dispatchEvent(new CustomEvent("homeLogoIntroComplete"));
    };

    intro.addEventListener("animationstart", (event) => {
      if (event.animationName === "home-logo-intro-fade") startClearing();
    });

    intro.addEventListener("animationend", (event) => {
      if (event.animationName === "home-logo-intro-fade") removeIntro();
    });

    window.setTimeout(startClearing, reduceMotion ? 1000 : 2800);
    window.setTimeout(removeIntro, reduceMotion ? 1600 : 3700);
  }

  function renderHalftoneTitle() {
    const titles = Array.from(document.querySelectorAll("[data-halftone-title]"));
    titles.forEach((title) => {
      if (title.closest(".cadavre-title")) {
        createSlicedTitle(title);
      } else {
        createHalftoneTitle(title);
      }
    });
  }

  function createSlicedTitle(title) {
    const text = title.dataset.halftoneText || title.textContent.trim();
    const progressDelay = Number.parseFloat(title.dataset.halftoneDelay || "0") || 0;
    const scrollSource = title.closest("[data-cadavre-intro]") || title;
    let ticking = false;
    let pieces = [];
    let progress = 0;

    buildPieces();

    function buildPieces() {
      title.classList.remove("is-ready");
      title.classList.add("sliced-title");

      const letters = Array.from(text);
      const piecesPerLetter = 4;
      let pieceIndex = 0;
      const fragmentMarkup = letters
        .map((letter, letterIndex) => {
          const letterPieces = Array.from({ length: piecesPerLetter }, (_, localIndex) => {
            const block = createLetterBlockShape(localIndex, letterIndex, text.length);
            const wordCenterX = ((letterIndex + block.centerX / 100) / letters.length) * 100;
            pieceIndex += 1;

            return [
              '<span class="sliced-title-piece sliced-title-piece--',
              block.kind,
              '" aria-hidden="true" style="clip-path: polygon(',
              block.clip,
              ')" data-piece="',
              pieceIndex,
              '" data-center-x="',
              wordCenterX.toFixed(2),
              '" data-center-y="',
              block.centerY.toFixed(2),
              '">',
              escapeHtml(letter),
              "</span>"
            ].join("");
          }).join("");

          return [
            '<span class="sliced-letter">',
            '<span class="sliced-letter-fill" aria-hidden="true">',
            escapeHtml(letter),
            "</span>",
            letterPieces,
            "</span>"
          ].join("");
        })
        .join("");

      title.innerHTML = [
        '<span class="sliced-title-normal">',
        escapeHtml(text),
        "</span>",
        '<span class="sliced-title-pieces" aria-hidden="true">',
        fragmentMarkup,
        "</span>"
      ].join("");

      pieces = Array.from(title.querySelectorAll(".sliced-title-piece")).map((piece, index) => {
        const noiseA = seededNoise(index + text.length * 3, text.length);
        const noiseB = seededNoise(index + text.length * 5, index * 2);
        const centerX = Number.parseFloat(piece.dataset.centerX || "50");
        const centerY = Number.parseFloat(piece.dataset.centerY || "50");
        const fromLeft = centerX < 50;
        const fromTop = centerY < 50;
        const horizontalDistance = 220 + noiseA * 420;
        const verticalDistance = 90 + noiseB * 260;
        const crossDrift = (seededNoise(index * 17, text.length) - 0.5) * 210;

        return {
          element: piece,
          dx: (fromLeft ? -1 : 1) * horizontalDistance,
          dy: (fromTop ? -1 : 1) * verticalDistance + crossDrift,
          rotation: (fromLeft ? -1 : 1) * (8 + noiseA * 28),
          delay: noiseA * 0.22
        };
      });

      title.classList.add("is-ready");
      update();
    }

    function update() {
      const rect = scrollSource.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;
      const cadavreTitle = title.closest(".cadavre-title");
      const rawProgress = reduceMotion
        ? 1
        : cadavreTitle
          ? getCadavreSequenceProgress(scrollSource, viewportHeight)
          : getLocalTitleProgress(rect, viewportHeight);
      const assembleProgress = cadavreTitle ? clamp(rawProgress / 0.42, 0, 1) : rawProgress;
      progress = clamp((assembleProgress - progressDelay) / (1 - progressDelay), 0, 1);

      const resolve = easeInOutCubic(progress);
      const joinProgress = easeInOutCubic(clamp((rawProgress - 0.42) / 0.18, 0, 1));
      if (cadavreTitle) {
        updateCadavreJoin(cadavreTitle, joinProgress);
        updateCadavreScrollLayer(cadavreTitle, rawProgress, joinProgress);
      }
      title.style.setProperty("--sliced-normal-opacity", "0");

      pieces.forEach((piece) => {
        const localProgress = clamp((resolve - piece.delay * 0.34) / (1 - piece.delay * 0.34), 0, 1);
        const gather = easeOutCubic(localProgress);
        const lockAssembled = joinProgress > 0.96;
        const x = lockAssembled ? 0 : piece.dx * (1 - gather);
        const y = lockAssembled ? 0 : piece.dy * (1 - gather);
        const rotation = lockAssembled ? 0 : piece.rotation * (1 - gather);

        piece.element.style.opacity = "1";
        piece.element.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation.toFixed(2)}deg)`;
      });
    }

    function getLocalTitleProgress(rect, viewportHeight) {
      const start = viewportHeight * 0.48;
      const end = viewportHeight * -0.14;
      return clamp((start - rect.top) / (start - end), 0, 1);
    }

    function getCadavreSequenceProgress(source, viewportHeight) {
      const board = document.querySelector(".contents-board");
      const sourceRect = source.getBoundingClientRect();
      const boardRect = board?.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const startScroll = scrollY + sourceRect.top - viewportHeight * 0.52;
      const endScroll = boardRect
        ? scrollY + boardRect.top - viewportHeight * 0.38
        : startScroll + viewportHeight * 1.45;
      const range = Math.max(endScroll - startScroll, viewportHeight * 0.9);

      return clamp((scrollY - startScroll) / range, 0, 1);
    }

    function scheduleUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    function updateCadavreJoin(cadavreTitle, joinProgress) {
      const topLine = cadavreTitle.querySelector(".cadavre-title-line--left");
      const bottomLine = cadavreTitle.querySelector(".cadavre-title-line--right");
      if (!topLine || !bottomLine || !topLine.classList.contains("is-ready") || !bottomLine.classList.contains("is-ready")) {
        return;
      }

      const topText = topLine.dataset.halftoneText || topLine.textContent.trim();
      const bottomText = bottomLine.dataset.halftoneText || bottomLine.textContent.trim();
      const prefixText = topText.slice(0, -1);
      const sharedLetter = topText.slice(-1);
      const prefixWidth = measureRenderedText(topLine, prefixText);
      const sharedWidth = measureRenderedText(topLine, sharedLetter);
      const bottomWidth = measureRenderedText(bottomLine, bottomText);
      const joinedWidth = prefixWidth + bottomWidth;
      const sharedCenter = prefixWidth + sharedWidth / 2;
      const finalShiftX = joinedWidth / 2 - sharedCenter;
      const topHeight = topLine.getBoundingClientRect().height || Number.parseFloat(window.getComputedStyle(topLine).fontSize) || 0;
      const initialGap = (Number.parseFloat(window.getComputedStyle(topLine).fontSize) || 0) * 0.62;

      cadavreTitle.style.setProperty("--cadavre-shift-x", `${lerp(0, finalShiftX, joinProgress).toFixed(3)}px`);
      cadavreTitle.style.setProperty("--cadavre-line-gap", `${lerp(initialGap, -topHeight, joinProgress).toFixed(3)}px`);
      cadavreTitle.style.setProperty("--cadavre-line-x", `${lerp(0, prefixWidth, joinProgress).toFixed(3)}px`);
      cadavreTitle.style.setProperty("--cadavre-line-height", "0.86");
    }

    function updateCadavreScrollLayer(cadavreTitle, rawProgress, joinProgress) {
      const lockup = cadavreTitle.closest("[data-cadavre-lockup]");
      if (!lockup) return;
      const joined = joinProgress > 0.985;
      const board = document.querySelector(".contents-board");
      const boardTop = board?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;

      lockup.classList.remove("is-difference-layer");
      lockup.style.setProperty("--cadavre-fall-y", "0px");
      lockup.style.setProperty("--cadavre-blur", "0px");
      lockup.style.setProperty("--cadavre-fade", "1");

      if (joined && boardTop < viewportHeight * 0.62 && lockup.dataset.sequenceComplete !== "true") {
        lockup.dataset.sequenceComplete = "true";
        document.dispatchEvent(new CustomEvent("cadavre:title-complete"));
      }
    }

    function measureRenderedText(element, value) {
      const computed = window.getComputedStyle(element);
      const fontSize = Number.parseFloat(computed.fontSize) || 96;
      const fontWeight = computed.fontWeight || "700";
      const fontFamily = computed.fontFamily || "Helvetica, Helvetica Neue, Arial, sans-serif";
      const fontStyle = computed.fontStyle || "normal";
      const canvas = measureRenderedText.canvas || (measureRenderedText.canvas = document.createElement("canvas"));
      const context = canvas.getContext("2d");
      if (!context) return 0;
      context.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontFamily}`;
      return context.measureText(value).width;
    }

    function createLetterBlockShape(localIndex, letterIndex, seed) {
      const shapes = [
        { kind: "top-block", points: [[-4, -4], [104, -4], [99, 54], [-2, 48]], centerX: 50, centerY: 24 },
        { kind: "left-block", points: [[-4, 38], [57, 34], [52, 104], [-4, 104]], centerX: 26, centerY: 70 },
        { kind: "right-block", points: [[45, 31], [104, 36], [104, 104], [50, 101]], centerX: 76, centerY: 69 },
        { kind: "cross-block", points: [[9, 46], [94, 42], [100, 74], [4, 78]], centerX: 52, centerY: 60 }
      ];
      const source = shapes[localIndex] || shapes[0];
      const skew = (seededNoise(letterIndex * 31 + localIndex * 7, seed) - 0.5) * 4;
      const lift = (seededNoise(letterIndex * 37 + localIndex * 11, seed) - 0.5) * 4;
      const points = source.points.map(([x, y], pointIndex) => [
        x + skew * (pointIndex % 2 === 0 ? 1 : -0.5),
        y + lift * (pointIndex < 2 ? 1 : -0.5)
      ]);

      return {
        centerX: source.centerX,
        centerY: source.centerY,
        kind: source.kind,
        clip: points
          .map(([x, y]) => `${clamp(x, -8, 108).toFixed(2)}% ${clamp(y, -8, 108).toFixed(2)}%`)
          .join(", ")
      };
    }
  }

  function createHalftoneTitle(title) {
    const mode = title.dataset.halftoneMode || "hover";
    const text = title.dataset.halftoneText || title.textContent.trim();
    const progressDelay = Number.parseFloat(title.dataset.halftoneDelay || "0") || 0;
    const scrollSource = title.closest("[data-cadavre-intro]") || title;
    let ticking = false;
    let buildTicking = false;
    let dots = [];
    let circles = [];
    let svg = null;
    let progress = 0;

    buildDots();

    function buildDots() {
      title.classList.remove("is-ready");
      title.classList.add("halftone-title");

      const computed = window.getComputedStyle(title);
      const fontSize = Number.parseFloat(computed.fontSize) || 96;
      const fontWeight = computed.fontWeight || "700";
      const fontFamily = computed.fontFamily || "Helvetica, Helvetica Neue, Arial, sans-serif";
      const fontStyle = computed.fontStyle || "normal";
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;

      context.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontFamily}`;
      const metrics = context.measureText(text);
      const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.74;
      const descent = metrics.actualBoundingBoxDescent || fontSize * 0.22;
      const margin = Math.ceil(fontSize * 0.24);
      const width = Math.ceil(metrics.width + margin * 2);
      const height = Math.ceil(ascent + descent + margin * 2);
      const baseline = margin + ascent;
      const step = clamp(fontSize * 0.075, 5.5, 10.5);
      const centerX = width / 2;
      const centerY = height / 2;

      canvas.width = width;
      canvas.height = height;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#000";
      context.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontFamily}`;
      context.textBaseline = "alphabetic";
      context.fillText(text, margin, baseline);

      const imageData = context.getImageData(0, 0, width, height).data;
      dots = [];

      for (let y = margin * 0.28; y < height - margin * 0.16; y += step) {
        for (let x = margin * 0.18; x < width - margin * 0.12; x += step) {
          const alpha = sampleAlpha(imageData, width, height, x, y);
          if (alpha < 0.18) continue;

          const interior = getInteriorDensity(imageData, width, height, x, y, step);
          const directionX = x - centerX;
          const directionY = y - centerY;
          const distance = Math.max(Math.hypot(directionX, directionY), 1);
          const jitter = seededNoise(x, y);
          const drift = fontSize * (0.2 + jitter * 0.46);

          dots.push({
            x,
            y,
            r: step * (0.12 + interior * 0.46),
            finalR: step * (0.2 + interior * 1.12),
            dx: (directionX / distance) * drift + (jitter - 0.5) * fontSize * 0.38,
            dy: (directionY / distance) * drift + (seededNoise(y, x) - 0.5) * fontSize * 0.3,
            delay: jitter * 0.18
          });
        }
      }

      title.innerHTML = [
        '<span class="halftone-normal">',
        escapeHtml(text),
        "</span>",
        '<svg class="halftone-svg" aria-hidden="true" focusable="false" viewBox="0 0 ',
        width,
        " ",
        height,
        '" preserveAspectRatio="xMidYMid meet"></svg>'
      ].join("");

      title.style.setProperty("--halftone-width", `${width}px`);
      title.style.setProperty("--halftone-height", `${height}px`);
      title.classList.add("is-ready");
      svg = title.querySelector(".halftone-svg");
      if (!svg) return;
      svg.innerHTML = dots
        .map((dot, index) =>
          [
            '<circle cx="',
            dot.x.toFixed(2),
            '" cy="',
            dot.y.toFixed(2),
            '" r="0" opacity="0" data-dot="',
            index,
            '"></circle>'
          ].join("")
        )
        .join("");
      circles = Array.from(svg.querySelectorAll("circle"));
      update();
    }

    function update() {
      if (mode === "scroll") {
        const rect = scrollSource.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;
        const start = viewportHeight * 0.86;
        const end = viewportHeight * 0.18;
        const rawProgress = reduceMotion ? 1 : clamp((start - rect.top) / (start - end), 0, 1);
        progress = clamp((rawProgress - progressDelay) / (1 - progressDelay), 0, 1);
      } else {
        progress = 1;
      }

      const normalOpacity = mode === "scroll" ? easeInOutCubic(clamp((progress - 0.88) / 0.12, 0, 1)) : 1;
      const dotOpacity = mode === "scroll" ? clamp(1 - (progress - 0.72) / 0.24, 0, 1) : 0;
      const resolve = easeInOutCubic(progress);

      title.style.setProperty("--halftone-normal-opacity", normalOpacity.toFixed(3));

      dots.forEach((dot, index) => {
        const circle = circles[index];
        if (!circle) return;
        const localResolve = clamp((resolve - dot.delay * 0.38) / (1 - dot.delay * 0.38), 0, 1);
        const gather = easeOutCubic(localResolve);
        const radius = lerp(dot.finalR, dot.r, gather);
        const opacity = dotOpacity * clamp(1.08 - gather * 0.16, 0, 1);

        circle.setAttribute("cx", (dot.x + dot.dx * (1 - gather)).toFixed(2));
        circle.setAttribute("cy", (dot.y + dot.dy * (1 - gather)).toFixed(2));
        circle.setAttribute("r", radius.toFixed(2));
        circle.setAttribute("opacity", opacity.toFixed(3));
      });
    }

    function scheduleUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }

    function scheduleBuild() {
      if (buildTicking) return;
      buildTicking = true;
      window.requestAnimationFrame(() => {
        buildDots();
        buildTicking = false;
      });
    }

    if (mode === "scroll") {
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
    }
    window.addEventListener("resize", scheduleBuild, { passive: true });
  }

  function renderPlanField() {
    const field = document.querySelector("[data-plan-field]");
    if (!field) return;
    const scatterSlots = createScatterSlots(projects.length);
    field.innerHTML = projects
      .map((project, index) => {
        const scatter = scatterSlots[index] || { x: project.position?.x ?? 50, y: project.position?.y ?? 50 };
        const rotation = randomBetween(-17, 17);
        const stackX = 50 + ((index % 5) - 2) * 1.25 + Math.floor(index / 5) * 0.75;
        const stackY = 51 + ((index % 4) - 1.5) * 1.25 - Math.floor(index / 5) * 0.6;
        const stackRotation = (index % 2 === 0 ? -1 : 1) * (2.5 + (index % 5) * 1.15);
        const grainA = 18 + ((index * 23) % 64);
        const grainB = 21 + ((index * 31) % 58);
        const grainRot = 72 + ((index * 37) % 96);
        const windX = randomBetween(-9, 9);
        const windY = randomBetween(-7, 7);
        const windRotation = randomBetween(-16, 16);
        const delay = randomBetween(120, 680) + index * 34;
        const duration = randomBetween(1700, 2900);
        return [
          '<button class="plan-fragment" type="button" style="--x:',
          stackX,
          "%;--y:",
          stackY,
          "%;--rotation:",
          stackRotation,
          ";--grain-a:",
          grainA,
          "%;--grain-b:",
          grainB,
          "%;--grain-rot:",
          grainRot,
          'deg" data-project-id="',
          project.id,
          '" data-target-x="',
          scatter.x,
          '" data-target-y="',
          scatter.y,
          '" data-target-rotation="',
          rotation,
          '" data-stack-x="',
          stackX,
          '" data-stack-y="',
          stackY,
          '" data-stack-rotation="',
          stackRotation,
          '" data-wind-x="',
          windX,
          '" data-wind-y="',
          windY,
          '" data-wind-rotation="',
          windRotation,
          '" data-delay="',
          delay,
          '" data-duration="',
          duration,
          '" aria-label="Open ',
          escapeHtml(project.title),
          '">',
          planSvg(project, project.shape, { showTitle: false }),
          '<span class="rotate-handle rotate-handle--nw" aria-hidden="true"></span>',
          '<span class="rotate-handle rotate-handle--ne" aria-hidden="true"></span>',
          '<span class="rotate-handle rotate-handle--se" aria-hidden="true"></span>',
          '<span class="rotate-handle rotate-handle--sw" aria-hidden="true"></span>',
          '<span class="resize-handle resize-handle--nw" aria-hidden="true"></span>',
          '<span class="resize-handle resize-handle--ne" aria-hidden="true"></span>',
          '<span class="resize-handle resize-handle--se" aria-hidden="true"></span>',
          '<span class="resize-handle resize-handle--sw" aria-hidden="true"></span>',
          "</button>"
        ].join("");
      })
      .join("");
    enableDragging(field);
  }

  function enableDragging(field) {
    const fragments = Array.from(field.querySelectorAll(".plan-fragment"));
    let topLayer = 20;

    const controllers = fragments.map((fragment) => {
      const rotateHandles = Array.from(fragment.querySelectorAll(".rotate-handle"));
      const resizeHandles = Array.from(fragment.querySelectorAll(".resize-handle"));
      let pointerId = null;
      let action = null;
      let moved = false;
      let hasScattered = false;
      let scatterTimer = null;
      let animationFrame = null;
      let dragBounds = null;
      let startPointerX = 0;
      let startPointerY = 0;
      let startCenterX = 0;
      let startCenterY = 0;
      let startRotation = 0;
      let startAngle = 0;
      let startDistance = 1;
      let startWidth = 0;
      let baseWidth = fragment.offsetWidth;
      let userControlled = false;
      const target = {
        x: Number.parseFloat(fragment.dataset.targetX) || 50,
        y: Number.parseFloat(fragment.dataset.targetY) || 50,
        rotation: Number.parseFloat(fragment.dataset.targetRotation) || 0
      };
      const wind = {
        x: Number.parseFloat(fragment.dataset.windX) || 0,
        y: Number.parseFloat(fragment.dataset.windY) || 0,
        rotation: Number.parseFloat(fragment.dataset.windRotation) || 0
      };
      const stack = {
        x: Number.parseFloat(fragment.dataset.stackX) || 50,
        y: Number.parseFloat(fragment.dataset.stackY) || 50,
        rotation: Number.parseFloat(fragment.dataset.stackRotation) || 0
      };
      const delay = Number.parseFloat(fragment.dataset.delay) || 0;
      const duration = Number.parseFloat(fragment.dataset.duration) || 2200;
      const state = {
        x: 0,
        y: 0,
        width: baseWidth,
        rotation: stack.rotation
      };

      placeAt(stack);

      rotateHandles.forEach((rotateHandle) => {
        rotateHandle.addEventListener("pointerdown", (event) => {
          startGesture("rotate", event, rotateHandle);
        });

        rotateHandle.addEventListener("pointermove", (event) => {
          if (action !== "rotate" || pointerId !== event.pointerId) return;
          state.rotation = normalizeRotation(startRotation + pointerAngle(event) - startAngle);
          moved = true;
          applyState();
        });

        rotateHandle.addEventListener("pointerup", (event) => {
          endGesture(event, rotateHandle);
        });

        rotateHandle.addEventListener("pointercancel", (event) => {
          endGesture(event, rotateHandle);
        });
      });

      resizeHandles.forEach((resizeHandle) => {
        resizeHandle.addEventListener("pointerdown", (event) => {
          startGesture("resize", event, resizeHandle);
        });

        resizeHandle.addEventListener("pointermove", (event) => {
          if (action !== "resize" || pointerId !== event.pointerId) return;
          const ratio = pointerDistance(event) / startDistance;
          const maxWidth = Math.min(1800, Math.max(field.clientWidth * 1.28, 860));
          const nextWidth = clamp(startWidth * ratio, 110, maxWidth);
          state.width = nextWidth;
          moved = true;
          applyState();
        });

        resizeHandle.addEventListener("pointerup", (event) => {
          endGesture(event, resizeHandle);
        });

        resizeHandle.addEventListener("pointercancel", (event) => {
          endGesture(event, resizeHandle);
        });
      });

      fragment.addEventListener("pointerdown", (event) => {
        if (event.target.closest(".rotate-handle, .resize-handle")) return;
        startGesture("drag", event, fragment);
      });

      fragment.addEventListener("pointermove", (event) => {
        if (action !== "drag" || pointerId !== event.pointerId) return;
        const dx = event.clientX - startPointerX;
        const dy = event.clientY - startPointerY;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        const bounds = dragBounds || getPageDragBounds();
        state.x = clamp(startCenterX + dx, bounds.minX, bounds.maxX);
        state.y = clamp(startCenterY + dy, bounds.minY, bounds.maxY);
        applyState();
      });

      fragment.addEventListener("pointerup", (event) => {
        if (action !== "drag" || pointerId !== event.pointerId) return;
        const shouldOpen = !moved;
        endGesture(event, fragment);
        if (shouldOpen) {
          window.location.href = projectUrl(fragment.dataset.projectId);
        }
      });

      fragment.addEventListener("pointercancel", (event) => {
        endGesture(event, fragment);
      });

      function startGesture(nextAction, event, captureTarget) {
        event.preventDefault();
        event.stopPropagation();
        userControlled = true;
        cancelScatter();
        pointerId = event.pointerId;
        action = nextAction;
        moved = nextAction !== "drag";
        startPointerX = event.clientX;
        startPointerY = event.clientY;
        startCenterX = state.x;
        startCenterY = state.y;
        startRotation = state.rotation;
        startAngle = pointerAngle(event);
        startDistance = Math.max(pointerDistance(event), 1);
        startWidth = state.width;
        dragBounds = nextAction === "drag" ? getPageDragBounds() : null;
        fragment.classList.toggle("dragging", nextAction === "drag");
        fragment.classList.toggle("rotating", nextAction === "rotate");
        fragment.classList.toggle("resizing", nextAction === "resize");
        fragment.style.zIndex = String(++topLayer);
        if (captureTarget.setPointerCapture) {
          captureTarget.setPointerCapture(pointerId);
        }
      }

      function endGesture(event, captureTarget, clearClasses = true) {
        if (pointerId !== event.pointerId) return;
        if (clearClasses) {
          fragment.classList.remove("dragging", "rotating", "resizing");
        }
        if (captureTarget.hasPointerCapture?.(event.pointerId)) {
          captureTarget.releasePointerCapture(event.pointerId);
        }
        pointerId = null;
        action = null;
        dragBounds = null;
      }

      function scatter(jump = false) {
        if (hasScattered || userControlled || action) return;
        hasScattered = true;

        if (jump) {
          placeAt(target);
          return;
        }

        const startState = { ...state };
        const targetPoint = percentPoint(target);
        const targetRotation = normalizeRotation(target.rotation + wind.rotation * 0.18);

        scatterTimer = window.setTimeout(() => {
          const startTime = performance.now();

          function step(now) {
            if (userControlled || action) return;
            const progress = clamp((now - startTime) / duration, 0, 1);
            const spread = easeOutCubic(progress);
            state.x = lerp(startState.x, targetPoint.x, spread);
            state.y = lerp(startState.y, targetPoint.y, spread);
            state.rotation = normalizeRotation(lerp(startState.rotation, targetRotation, spread));

            state.width = baseWidth;
            applyState();

            if (progress < 1) {
              animationFrame = window.requestAnimationFrame(step);
            } else {
              state.x = targetPoint.x;
              state.y = targetPoint.y;
              state.rotation = targetRotation;
              applyState();
              animationFrame = null;
            }
          }

          animationFrame = window.requestAnimationFrame(step);
        }, delay);
      }

      function refreshBaseWidth() {
        if (userControlled) return;
        fragment.style.width = "";
        baseWidth = fragment.offsetWidth;
        state.width = baseWidth;
        if (hasScattered) {
          placeAt(target);
        } else {
          placeAt(stack);
        }
      }

      function applyState() {
        fragment.style.left = `${state.x}px`;
        fragment.style.top = `${state.y}px`;
        fragment.style.width = `${state.width}px`;
        fragment.style.setProperty("--rotation", state.rotation);
        fragment.dataset.rotation = String(state.rotation);
      }

      function placeAt(point) {
        const pixelPoint = percentPoint(point);
        state.x = pixelPoint.x;
        state.y = pixelPoint.y;
        state.rotation = normalizeRotation(point.rotation || 0);
        state.width = baseWidth;
        applyState();
      }

      function pointerAngle(event) {
        const fieldRect = field.getBoundingClientRect();
        const centerX = fieldRect.left + state.x;
        const centerY = fieldRect.top + state.y;
        return (Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI;
      }

      function pointerDistance(event) {
        const fieldRect = field.getBoundingClientRect();
        const centerX = fieldRect.left + state.x;
        const centerY = fieldRect.top + state.y;
        return Math.hypot(event.clientX - centerX, event.clientY - centerY);
      }

      function percentPoint(point) {
        return {
          x: (field.clientWidth * point.x) / 100,
          y: (field.clientHeight * point.y) / 100
        };
      }

      function getPageDragBounds() {
        const fieldRect = field.getBoundingClientRect();
        const fieldPageLeft = fieldRect.left + window.scrollX;
        const fieldPageTop = fieldRect.top + window.scrollY;
        const pageWidth = document.documentElement.clientWidth;
        const pageHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        const allowance = state.width * 0.58;

        return {
          minX: -fieldPageLeft - allowance,
          maxX: pageWidth - fieldPageLeft + allowance,
          minY: -fieldPageTop - allowance,
          maxY: pageHeight - fieldPageTop + allowance
        };
      }

      function cancelScatter() {
        window.clearTimeout(scatterTimer);
        if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
        }
        scatterTimer = null;
        animationFrame = null;
      }

      return {
        scatter,
        refreshBaseWidth,
        placeAtTarget: () => placeAt(target)
      };
    });

    function releaseStack(jump = false) {
      field.classList.add("scattered");
      controllers.forEach((controller) => controller.scatter(jump));
    }

    let hasReleasedStack = false;
    function releaseStackOnce(jump = false) {
      if (hasReleasedStack) return;
      hasReleasedStack = true;
      window.setTimeout(() => releaseStack(jump), reduceMotion ? 0 : 280);
    }

    document.addEventListener("cadavre:title-complete", () => releaseStackOnce(reduceMotion), { once: true });

    if (reduceMotion) {
      releaseStackOnce(true);
    }

    window.addEventListener(
      "resize",
      () => {
        controllers.forEach((controller) => controller.refreshBaseWidth());
      },
      { passive: true }
    );

    function lerp(start, end, progress) {
      return start + (end - start) * progress;
    }

    function normalizeRotation(value) {
      let rotation = ((value + 180) % 360) - 180;
      if (rotation < -180) rotation += 360;
      return Math.round(rotation * 10) / 10;
    }
  }

  function renderCompactIndex() {
    const index = document.querySelector("[data-compact-index]");
    if (!index) return;
    index.innerHTML = projects
      .slice(0, 6)
      .map(
        (project, projectIndex) => `
          <a class="index-row" href="${projectUrl(project.id)}">
            <span>${String(projectIndex + 1).padStart(2, "0")}</span>
            <span>${escapeHtml(project.title)}</span>
            <span>${escapeHtml(project.type)}</span>
            <span>${escapeHtml(project.year)}</span>
          </a>
        `
      )
      .join("");
  }

  function initContactSocialLinks() {
    const emailLink = document.querySelector("[data-contact-email]");
    if (!emailLink) return;
    const address = String(emailLink.dataset.contactEmail || "").trim();
    if (!address) return;
    const defaultLabel = emailLink.dataset.contactLabel || address;
    const defaultAriaLabel = emailLink.getAttribute("aria-label") || `Email: ${address}`;
    let restoreTimer = 0;

    emailLink.addEventListener("click", () => {
      if (!navigator.clipboard?.writeText) return;
      navigator.clipboard.writeText(address).then(() => {
        window.clearTimeout(restoreTimer);
        emailLink.dataset.contactLabel = `${address} copied`;
        emailLink.setAttribute("aria-label", `Email: ${address}. Copied to clipboard.`);
        restoreTimer = window.setTimeout(() => {
          emailLink.dataset.contactLabel = defaultLabel;
          emailLink.setAttribute("aria-label", defaultAriaLabel);
        }, 1800);
      }).catch(() => {});
    });
  }

  function renderCatalogue() {
    const catalogue = document.querySelector("[data-work-catalogue]");
    if (!catalogue) return;
    const params = new URLSearchParams(window.location.search);
    if (params.has("collection") || params.has("type")) {
      params.delete("collection");
      params.delete("type");
      const cleanUrl = new URL(window.location.href);
      cleanUrl.search = params.toString();
      window.history.replaceState({}, "", cleanUrl);
    }
    catalogue.dataset.collection = "work";
    const filter = document.querySelector("[data-category-filter]");
    const categoryForProject = (project) =>
      workCategoryOrder.includes(project.workCategory) ? project.workCategory : "Academic";
    const categoryEntries = workCategoryOrder
      .map((category) => [
        category,
        allWorkProjects.filter((project) => categoryForProject(project) === category)
      ]);
    const categoryLookup = new Map(categoryEntries);
    const populatedCategories = categoryEntries
      .filter(([, categoryProjects]) => categoryProjects.length > 0)
      .map(([category]) => category);
    const requestedCategory = String(params.get("category") || "").toLowerCase();
    const categoryBySlug = new Map(
      populatedCategories.map((category) => [category.toLowerCase(), category])
    );
    let activeCategory =
      requestedCategory === "archive"
        ? "archive"
        : categoryBySlug.get(requestedCategory) || "all";
    let activeView = "grid";
    const mobileDefaultView = "grid";
    if (filter) {
      filter.innerHTML =
        '<option value="all">All</option>' +
        populatedCategories
          .map((category) => `<option value="${category}">${category}</option>`)
          .join("") +
        (archiveWorkProjects.length ? '<option value="archive">Archive</option>' : "");
    }

    if (filter) filter.value = activeCategory;

    function draw() {
      activeCategory = filter?.value || activeCategory || "all";
      const visible =
        activeCategory === "archive"
          ? archiveWorkProjects
          : activeCategory === "all"
            ? allWorkProjects
            : categoryLookup.get(activeCategory) || [];

      catalogue.innerHTML = visible.map((project, index) => projectCard(project, index, activeView === "grid")).join("");
      updateCategoryButtons();
    }

    function setCategory(category) {
      activeCategory = category;
      if (filter) filter.value = category;
      draw();
    }

    function updateCategoryButtons() {
      document.querySelectorAll("[data-category-token]").forEach((button) => {
        const isActive = button.dataset.categoryToken === activeCategory;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    function setView(view, options = {}) {
      activeView = ["grid", "list"].includes(view) ? view : "grid";
      document.querySelectorAll("[data-view-mode]").forEach((item) => {
        item.classList.toggle("active", item.dataset.viewMode === activeView);
      });

      catalogue.hidden = false;
      catalogue.dataset.view = activeView;

      if (!options.skipUrl) updateWorkViewUrl(activeView);
    }

    function updateWorkViewUrl(view) {
      const url = new URL(window.location.href);
      if (view === "grid") {
        url.searchParams.delete("view");
      } else {
        url.searchParams.set("view", view);
      }
      window.history.replaceState({}, "", url);
    }

    function renderCategoryMarquee() {
      const track = document.querySelector("[data-work-category-track]");
      if (!track) return;
      const tokens = [
        { label: "All", value: "all" },
        ...populatedCategories.map((category) => ({
          label: category,
          value: category
        })),
        ...(archiveWorkProjects.length ? [{ label: "Archive", value: "archive" }] : [])
      ];
      track.innerHTML = tokens
        .map((token, index) =>
          `<button type="button" class="marquee-token marquee-filter is-visible" data-category-token="${escapeHtml(token.value)}" style="--token-index:${index}">${escapeHtml(token.label)}</button>`
        )
        .join("");
      updateCategoryButtons();

      track.addEventListener("click", (event) => {
        const button =
          event.target instanceof Element
            ? event.target.closest("[data-category-token]")
            : null;
        if (!button) return;
        setCategory(button.dataset.categoryToken || "all");
      });
    }

    document.querySelectorAll("[data-category-token='all']").forEach((button) => {
      button.addEventListener("click", () => setCategory("all"));
    });

    filter?.addEventListener("change", () => setCategory(filter.value || "all"));
    document.querySelectorAll("[data-view-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        setView(button.dataset.viewMode || "grid");
      });
    });

    renderCategoryMarquee();
    setView(params.get("view") || mobileDefaultView, { skipUrl: true });
    draw();
  }

  function workImage(project, raw, kind, first = false) {
    const path = optimizedSrc(raw);
    const src = escapeHtml(encodeURI(path));
    const spec = window.PORTFOLIO_CARDS?.[path.slice(1)];
    const size = spec ? ` width="${spec.w}" height="${spec.h}"` : imageDimensionAttrs(raw);
    const ratio = spec ? ` style="aspect-ratio:${spec.w}/${spec.h}"` : "";
    const sizes = kind === "list" ? "(max-width: 900px) min(900px, calc(200vw - 64px)), 816px" : "(max-width: 900px) calc(100vw - 48px), min(816px, calc(46.4vw - 36px))";
    const candidates = spec ? `srcset="${spec.set}" sizes="${sizes}"` : "";
    const loading = first ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    const alt = kind === "base" ? escapeHtml(projectImageAlt(project, raw, project.workImageAlt || project.title)) : "";
    if (kind === "alt") {
      return `<picture class="work-hover"><source media="(hover: hover) and (pointer: fine)" ${candidates || `srcset="${src}"`}>
        <img class="project-thumb-image project-thumb-image--alt" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt=""${size} loading="lazy" decoding="async" data-image-skeleton></picture>`;
    }
    const cls = kind === "base" ? ' class="project-thumb-image project-thumb-image--base"' : "";
    return `<img${cls} ${candidates} src="${src}" alt="${alt}"${size}${ratio} ${loading} decoding="async" data-image-skeleton>`;
  }

  function projectCard(project, index, activeGrid) {
    const projectNumber = index + 1;
    const thumbnail = project.workThumbnail || project.thumbnail;
    const thumbnailAlt =
      project.workThumbnailAlt || `assets/images/work-heroes-alt/${project.id}.webp`;
    const listThumbnail = project.workListThumbnail || project.workThumbnail || project.thumbnail;
    return `
      <a class="project-card" data-project-id="${escapeHtml(project.id)}" href="${projectUrl(project.id)}">
        <figure class="project-thumb">
          ${
            thumbnail
              ? `${workImage(project, thumbnail, "base", index === 0 && activeGrid)}
                ${workImage(project, thumbnailAlt, "alt")}`
              : planSvg(project, project.shape)
          }
        </figure>
        <figure class="project-thumb-list">
          ${listThumbnail ? workImage(project, listThumbnail, "list", index === 0 && !activeGrid) : planSvg(project, project.shape)}
        </figure>
        <div class="project-card-text">
          <span class="project-number">${String(projectNumber).padStart(2, "0")}</span>
          <h2>${escapeHtml(project.title)}</h2>
          <p class="project-card-meta">${projectCardMetadata(project)}</p>
        </div>
      </a>
    `;
  }

  function initMinimalLandingCarousel() {
    const carousel = document.querySelector("[data-landing-carousel]");
    if (!carousel) return;

    const media = carousel.closest(".minimal-landing-media");
    const track = carousel.querySelector(".minimal-landing-track");
    const slides = Array.from(carousel.querySelectorAll(".minimal-landing-slide"));
    if (!media || !track || slides.length < 2) return;

    const clone = (slide) => {
      const copy = slide.cloneNode(true);
      copy.removeAttribute("data-project-href");
      copy.removeAttribute("data-project-label");
      copy.setAttribute("alt", "");
      copy.setAttribute("aria-hidden", "true");
      copy.loading = "lazy";
      copy.fetchPriority = "low";
      return copy;
    };
    track.prepend(clone(slides[slides.length - 1]));
    track.append(clone(slides[0]));
    track.style.transform = "translate3d(-100%, 0, 0)";
    track.getBoundingClientRect();
    track.classList.add("is-ready");

    let active = 0;
    let position = 1;
    let animating = false;
    let paused = false;
    let timer = null;
    let finishTimer = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finishMove = () => {
      if (!animating) return;
      window.clearTimeout(finishTimer);
      if (position === 0 || position === slides.length + 1) {
        track.classList.remove("is-ready");
        position = active + 1;
        track.style.transform = `translate3d(-${position * 100}%, 0, 0)`;
        track.getBoundingClientRect();
        track.classList.add("is-ready");
      }
      animating = false;
    };

    const move = (direction) => {
      if (animating) return;
      slides[active].setAttribute("aria-hidden", "true");
      active = (active + direction + slides.length) % slides.length;
      const slide = slides[active];
      slide.setAttribute("aria-hidden", "false");
      carousel.href = slide.dataset.projectHref;
      carousel.setAttribute("aria-label", `View the ${slide.dataset.projectLabel} project`);
      position += direction;
      if (reduceMotion) {
        track.style.transform = `translate3d(-${(active + 1) * 100}%, 0, 0)`;
        position = active + 1;
        return;
      }
      animating = true;
      track.style.transform = `translate3d(-${position * 100}%, 0, 0)`;
      finishTimer = window.setTimeout(finishMove, 1600);
    };

    track.addEventListener("transitionend", (event) => {
      if (event.target === track && event.propertyName === "transform") finishMove();
    });
    media.querySelector("[data-landing-previous]").addEventListener("click", () => {
      move(-1);
      restartTimer();
    });
    media.querySelector("[data-landing-next]").addEventListener("click", () => {
      move(1);
      restartTimer();
    });
    media.addEventListener("mouseenter", () => { paused = true; });
    media.addEventListener("mouseleave", () => { paused = false; });
    media.addEventListener("focusin", () => { paused = true; });
    media.addEventListener("focusout", () => { paused = false; });

    function restartTimer() {
      window.clearInterval(timer);
      if (reduceMotion) return;
      timer = window.setInterval(() => {
        if (!paused && !document.hidden) move(1);
      }, 7000);
    }
    restartTimer();
  }

  function projectCardMetadata(project) {
    return project.year ? `<span>${escapeHtml(project.year)}</span>` : "";
  }

  function canonicalProjectId(id) {
    const aliases = {
      "hunters-point-housing": "hunters-point"
    };
    return aliases[id] || id;
  }

  function projectUrl(id) {
    return `/project/${encodeURIComponent(id)}/`;
  }

  function setProjectMeta(project) {
    // The generated HTML is the source of truth for canonical project metadata.
    // Keep its richer structured data and social images intact after rendering.
    if (document.getElementById("project-schema") &&
        /^\/project\/[^/]+\/(?:index\.html)?$/.test(window.location.pathname)) return;
    const seo = projectSeo[project.id] || {};
    const pageUrl = `https://andrew-wheat.com/project/${encodeURIComponent(project.id)}/`;
    const title = seo.title || `${project.title} | Andrew Wheat`;
    const description = seo.description || project.summary || project.description || "Architecture project by Andrew Wheat.";
    const keywords = projectKeywords(project, seo).join(", ");
    const image = seo.image || project.workListThumbnail || project.workThumbnail || project.heroImage || project.thumbnail || "assets/images/work-covers/wood-street-pool.webp";
    const imageUrl = encodeURI(image.startsWith("http")
      ? image
      : `https://andrew-wheat.com/${image.includes("/") ? image : `${project.imageBase || ""}${image}`}`);
    const imageAlt = seo.imageAlt || project.workImageAlt || `${project.title} architecture project by Andrew Wheat`;

    document.title = title;
    setHeadAttribute('link[rel="canonical"]', "href", pageUrl);
    setHeadContent('meta[name="description"]', description);
    setHeadContent('meta[name="keywords"]', keywords);
    setHeadContent('meta[property="og:title"]', title);
    setHeadContent('meta[property="og:description"]', description);
    setHeadContent('meta[property="og:url"]', pageUrl);
    setHeadContent('meta[property="og:image"]', imageUrl);
    setHeadContent('meta[property="og:image:alt"]', imageAlt);
    setHeadContent('meta[name="twitter:title"]', title);
    setHeadContent('meta[name="twitter:description"]', description);
    setHeadContent('meta[name="twitter:image"]', imageUrl);
    setHeadContent('meta[name="twitter:image:alt"]', imageAlt);
    setProjectSchema(project, pageUrl, description, imageUrl, keywords);
  }

  function projectKeywords(project, seo = {}) {
    return [
      seo.title ? seo.title.replace(" | Andrew Wheat", "") : project.title,
      ...(seo.keywords || []),
      project.type,
      ...(project.themes || []),
      ...recruiterKeywords
    ].filter(Boolean).filter((item, index, source) => source.indexOf(item) === index);
  }

  function setProjectSchema(project, pageUrl, description, imageUrl, keywords) {
    const schema = document.getElementById("project-schema");
    if (!schema) return;
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${pageUrl}#project`,
      "name": projectDisplayName(project),
      "url": pageUrl,
      "description": description,
      "image": imageUrl,
      "dateCreated": project.year || undefined,
      "keywords": keywords,
      "creator": {
        "@id": "https://andrew-wheat.com/#andrew-wheat"
      },
      "contributor": project.landscapeArchitect
        ? {
            "@type": "Organization",
            "name": project.landscapeArchitect
          }
        : undefined,
      "isPartOf": {
        "@type": "CreativeWork",
        "@id": "https://andrew-wheat.com/#portfolio",
        "name": "Andrew Wheat Architecture Portfolio"
      },
      "about": [project.type, ...(project.themes || []), ...(projectSeo[project.id]?.keywords || [])].filter(Boolean)
    });
  }

  function setHeadContent(selector, content) {
    let node = document.head.querySelector(selector);
    if (!node && selector.startsWith("meta[")) {
      node = document.createElement("meta");
      const nameMatch = selector.match(/name="([^"]+)"/);
      const propertyMatch = selector.match(/property="([^"]+)"/);
      if (nameMatch) node.setAttribute("name", nameMatch[1]);
      if (propertyMatch) node.setAttribute("property", propertyMatch[1]);
      document.head.appendChild(node);
    }
    if (node) node.setAttribute("content", content);
  }

  function setHeadAttribute(selector, attribute, value) {
    let node = document.head.querySelector(selector);
    if (!node && selector === 'link[rel="canonical"]') {
      node = document.createElement("link");
      node.setAttribute("rel", "canonical");
      document.head.appendChild(node);
    }
    if (node) node.setAttribute(attribute, value);
  }

  function renderProjectDetail() {
    const root = document.querySelector("[data-project-detail]");
    if (!root) return;
    const id = currentProjectId() || projects[0]?.id;
    const storedHiddenProject = storedArchivedProjects.find(
      (item) => item.id === id && item.siteHidden
    );
    if (storedHiddenProject) {
      window.location.replace("/work/");
      return;
    }
    const project = allProjects.find((item) => item.id === id) || projects[0];

    if (!project) {
      root.innerHTML = '<section class="section-grid page-intro"><h1>Project not found.</h1></section>';
      root.classList.remove("is-loading-text");
      return;
    }

    setProjectMeta(project);
    root.dataset.projectId = project.id;
    if (Array.isArray(project.story) && project.story.length) {
      root.innerHTML = projectEditorialDetail(project);
      const sheet = root.querySelector("[data-hp-sheet]");
      if (sheet) {
        const map = sheet.querySelector(".hp-map img");
        const revealKey = () => sheet.style.setProperty("--hp-sheet", `url("${sheet.dataset.hpSheet}")`);
        if (map.complete && map.naturalWidth) revealKey();
        else map.addEventListener("load", revealKey, { once: true });
      }
      root.classList.remove("is-loading-text");
      return;
    }

    root.innerHTML = `
      <section class="project-hero reveal">
        <div class="project-hero-drawing">
          ${
            project.heroImage
              ? projectImage(project, project.heroImage, project.overviewImageAlt || `${project.title} hero image`)
              : planSvg(project, project.shape)
          }
        </div>
        <div class="project-hero-text">
          <p class="section-kicker">${escapeHtml(project.type)}</p>
          <h1>${escapeHtml(project.title)}</h1>
          ${project.description ? `<p class="project-description">${escapeHtml(project.description)}</p>` : ""}
        </div>
      </section>
      <section class="project-meta reveal" aria-label="Project metadata">
        <div><span>Year</span>${escapeHtml(project.year)}</div>
        ${project.course ? `<div><span>Course</span>${escapeHtml(project.course)}</div>` : ""}
        ${project.studio ? `<div><span>Studio</span>${escapeHtml(project.studio)}</div>` : ""}
        <div><span>${escapeHtml(criticLabel(project))}</span>${escapeHtml(criticDisplay(project) || project.themes.join(", "))}</div>
        ${
          project.partners
            ? `<div><span>${escapeHtml(collaboratorLabel(project))}</span>${escapeHtml(
                peopleDisplay(project.partners)
              )}</div>`
            : ""
        }
        <div><span>Themes</span>${project.themes.map(escapeHtml).join(", ")}</div>
      </section>
      <section class="project-process reveal">
        ${project.question ? `<article class="project-question-subtitle"><p>${escapeHtml(project.question)}</p></article>` : ""}
        <article>
          <p class="section-kicker">${project.tectonics ? "Tectonics" : "Next"}</p>
          <p>${escapeHtml(project.tectonics || "Replace these placeholders with drawings, model images, process studies, and final documentation.")}</p>
        </article>
        ${
          project.contribution
            ? `<article><p class="section-kicker">Contribution</p><p>${escapeHtml(project.contribution)}</p></article>`
            : ""
        }
      </section>
      <section class="project-gallery reveal" aria-label="Project images">
        ${projectGallery(project)}
      </section>
      ${projectNavigation(project)}
    `;
    root.classList.remove("is-loading-text");
  }

  function projectEditorialDetail(project) {
    const openingImage = project.overviewImage || project.story[0]?.src || project.heroImage || project.thumbnail;
    const storyImages = project.story.filter((image) => image.src !== openingImage);

    return `
      <section class="project-editorial-hero reveal">
        <figure class="project-editorial-cover">
          ${openingImage ? projectImage(project, openingImage, project.overviewImageAlt || `${project.title} opening image`, "", "", true) : planSvg(project, project.shape)}
        </figure>
        <div class="project-editorial-text">
          <h1>${escapeHtml(project.title)}</h1>
          ${projectMetadataLines(project)}
          <p>${escapeHtml(project.description || "")}</p>
          ${projectExternalLink(project)}
          <p>${escapeHtml([project.tectonics, project.contribution].filter(Boolean).join(" "))}</p>
        </div>
      </section>
      ${
        project.preQuestionImage
          ? `<section class="project-pre-question reveal">
              <figure>
                ${projectImage(project, project.preQuestionImage, project.preQuestionImageAlt || project.title)}
              </figure>
            </section>`
          : ""
      }
      ${
        project.question
          ? `<section class="project-annotations" aria-label="Project framework">
              <p class="project-question-subtitle reveal">${escapeHtml(project.question)}</p>
            </section>`
          : ""
      }
      <section class="project-story" aria-label="${escapeHtml(project.title)} documentation">
        ${storyImages.map((image, index) => projectStoryFrame(project, image, index)).join("")}
      </section>
      ${projectNavigation(project)}
    `;
  }

  function projectNavigation(project) {
    const sequence = project.workArchiveOnly ? archiveWorkProjects : allWorkProjects;
    const index = sequence.findIndex(item => item.id === project.id);
    if (index < 0 || sequence.length < 2) return "";
    const previous = sequence[(index + sequence.length - 1) % sequence.length];
    const next = sequence[(index + 1) % sequence.length];

    return `
      <nav class="project-page-nav" aria-label="Project navigation">
        <a class="project-page-nav-link project-page-nav-link--previous" href="${projectUrl(previous.id)}" aria-label="Previous project: ${escapeHtml(previous.title)}" data-project-title="${escapeHtml(previous.title)}">
          <span aria-hidden="true">←</span>
        </a>
        <a class="project-page-nav-link project-page-nav-link--next" href="${projectUrl(next.id)}" aria-label="Next project: ${escapeHtml(next.title)}" data-project-title="${escapeHtml(next.title)}">
          <span aria-hidden="true">→</span>
        </a>
      </nav>
    `;
  }

  function ensureProjectNavigation() {
    if (document.body.dataset.page !== "project") return;
    if (document.querySelector(".project-page-nav")) return;
    const root = document.querySelector("[data-project-detail]");
    const id = currentProjectId();
    const project = projects.find((item) => item.id === id) || projects[0];
    if (!root || !project) return;
    root.insertAdjacentHTML("beforeend", projectNavigation(project));
  }

  function initProjectNavigationLabels() {
    document.querySelectorAll(".project-page-nav-link").forEach((link) => {
      if (link.dataset.projectTitle) return;
      const accessibleLabel = link.getAttribute("aria-label") || "";
      const projectTitle = accessibleLabel.replace(/^(?:previous|next) project:\s*/i, "").trim();
      if (projectTitle) link.dataset.projectTitle = projectTitle;
    });
  }

  function currentProjectId() {
    const params = new URLSearchParams(window.location.search);
    const queryId = params.get("id");
    if (queryId) return canonicalProjectId(queryId);
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    const projectIndex = pathParts.indexOf("project");
    const pathId = projectIndex >= 0 ? pathParts[projectIndex + 1] : "";
    return canonicalProjectId(pathId || "");
  }

  function projectAnnotation(label, text, index) {
    return `
      <article class="project-annotation reveal" style="--annotation-index: ${index}">
        ${label ? `<p class="annotation-label">${escapeHtml(label)}</p>` : ""}
        <p>${escapeHtml(text)}</p>
      </article>
    `;
  }

  function projectMetadataLines(project) {
    const customGroups = Array.isArray(project.metadataGroups) && project.metadataGroups.length
      ? project.metadataGroups
          .map((group) => (Array.isArray(group) ? group.filter(Boolean) : []))
          .filter((group) => group.length)
      : [];
    const overview = [
      ["Year", project.year],
      ["Location", project.location]
    ].filter((item) => item[1]);

    const detailGroups = customGroups.length
      ? customGroups.map((group) =>
          group
            .map((line, index) => projectMetadataItem(project, line, index))
            .filter(Boolean)
        )
      : [[
          ["Studio", project.course],
          ...(Array.isArray(project.additionalMetadata)
            ? project.additionalMetadata.map((item) => ["Context", item])
            : []),
          ["Term", project.studio],
          [criticLabel(project), criticDisplay(project)],
          [collaboratorLabel(project), peopleDisplay(project.partners)]
        ].filter((item) => item[1])];

    if (project.award) detailGroups.push([["Recognition", project.award, true]]);
    const groups = [overview, ...detailGroups].filter((group) => group.length);

    return `<div class="project-data" aria-label="Project information">${groups
      .map(
        (group) => `<dl class="project-data-group">${group
          .map(
            ([label, value, emphasized]) =>
              `<div class="project-data-row"><dt>${escapeHtml(label)}</dt><dd>${
                emphasized ? `<em>${escapeHtml(value)}</em>`
                  : label === "Critic" || label === "Critics"
                    ? window.criticProfileLinks(project, value, escapeHtml)
                    : escapeHtml(value)
              }</dd></div>`
          )
          .join("")}</dl>`
      )
      .join("")}</div>`;
  }

  function projectMetadataItem(project, line, index) {
    const value = String(line || "").trim();
    if (!value || value === project.location) return null;
    const prefixedLabels = [
      [/^Supervised by\s+/i, "Project lead"],
      [/^In collaboration with\s+/i, "Collaborator"]
    ];
    for (const [pattern, label] of prefixedLabels) {
      if (pattern.test(value)) return [label, value.replace(pattern, "")];
    }
    const labeled = value.match(/^([^:]+):\s*(.+)$/);
    if (labeled) return [labeled[1] === "Critics" ? "Critics" : labeled[1].replace(/s$/i, ""), labeled[2]];
    return [index === 0 ? "Context" : "Detail", value];
  }

  function projectExternalLink(project) {
    if (!project.externalLink?.url || !project.externalLink?.label) return "";
    return `<p class="project-external-link"><a href="${escapeHtml(project.externalLink.url)}" target="_blank" rel="noreferrer">${escapeHtml(project.externalLink.label)}</a></p>`;
  }

  function criticLabel(project) {
    return projectCritics(project).length === 1 ? "Critic" : "Critics";
  }

  function criticDisplay(project) {
    return projectCritics(project).join(", ");
  }

  function collaboratorLabel(project) {
    return peopleList(project.partners).length === 1 ? "Collaborator" : "Collaborators";
  }

  function projectCritics(project) {
    const names = peopleList(project.professors);
    if (project.id === "union-square-museum") return names;
    const normalizedNames = names.map((name) => name.toLowerCase());
    const pairedCritics = [
      normalizedNames.findIndex((name) => name.includes("marta") && name.includes("wisniewska")),
      normalizedNames.findIndex((name) => name.includes("tom") && name.includes("carruthers"))
    ];
    if (pairedCritics.every((index) => index >= 0)) {
      return pairedCritics.map((index) => names[index]);
    }
    return names.slice(0, 1);
  }

  function peopleDisplay(value) {
    return peopleList(value).join(", ");
  }

  function peopleList(value) {
    return String(value || "")
      .split(/\s*(?:,|\+|&|\band\b)\s*/i)
      .map((name) => name.trim())
      .filter(Boolean);
  }

  const mobileFullBleedLayouts = new Set([
    "drawing",
    "woven-iso-large",
    "hunters-drawing-large",
    "hunters-drawing-oversize",
    "hunters-native-parti",
    "wood-pool-site-plan",
    "wood-pool-section-large",
    "wood-pool-section-wide",
    "wood-pool-elevation-large",
    "enfield-site-drawing",
    "enfield-plan-wide",
    "enfield-section-wide",
    "enfield-detail-large",
    "cookhouse-axon-large",
    "deconstruct-board-large",
    "deconstruct-plan-elevation-pair"
  ]);

  const mobileScrollLayouts = new Set([
    "hunters-drawing-large",
    "hunters-drawing-oversize",
    "wood-pool-board",
    "wood-pool-site-plan",

    "wood-pool-section-wide",
    "wood-pool-elevation-large",
    "wood-pool-mech-system",
    "enfield-site-drawing",
    "enfield-site-plan-sequence",
    "enfield-plan-wide",
    "enfield-section-wide",
    "enfield-detail-large",
    "cookhouse-plans",
    "cookhouse-axon-large",
    "deconstruct-board-large",
    "deconstruct-plan-elevation-pair",
    "sustainable-plate"
  ]);

  const mobileObjectLayouts = new Set([
    "image",
    "split",
    "hunters-model-row",
    "hunters-model-feature",
    "hunters-circulation-model",
    "hunters-workshop-sequence",
    "wood-pool-interior",
    "wood-pool-model-row",
    "wood-pool-model-feature",
    "enfield-current-photo",
    "enfield-render-large",
    "enfield-rendering",
    "enfield-model-photo",
    "enfield-model-row",
    "enfield-detail-pair",
    "cookhouse-map",
    "cookhouse-study-pair",
    "cookhouse-model-pair",
    "cookhouse-dark-grid",
    "deconstruct-crossfade",
    "deconstruct-mural",
    "chair-precedent",
    "chair-motion-grid",
    "chair-white-grid",
    "ncsu-process-row"
  ]);

  function projectStoryFrameClasses(layout) {
    const classes = [`project-story-frame--${layout}`];
    if (mobileFullBleedLayouts.has(layout)) classes.push("mobile-full-bleed");
    if (mobileScrollLayouts.has(layout)) classes.push("mobile-scroll-x");
    if (mobileObjectLayouts.has(layout)) classes.push("mobile-object");
    if (!mobileFullBleedLayouts.has(layout) && !mobileScrollLayouts.has(layout)) classes.push("mobile-contained");
    return classes.join(" ");
  }

  function projectStoryItemCaption(caption) {
    return "";
  }

  function inferredStoryCaption(image, layout) {
    if (image.caption) return isPlaceholderCaption(image.caption) ? "" : image.caption;

    const sourceLabel = image.src ? humanizeMediaName(image.src) : "";
    const layoutLabels = {
      "hunters-context-animation": "Composite site systems.",
      "hunters-model-row": "Model study sequence.",
      "hunters-model-feature": "Physical model study.",
      "hunters-circulation-model": "Circulation model.",
      "hunters-workshop-sequence": "Workshop massing sequence.",
      "wood-pool-board": "Presentation board.",
      "wood-pool-floor-plans": "Floor plan plate.",
      "wood-pool-mech-system": "Mechanical system plate.",
      "wood-pool-detail-pair": "Envelope detail plate.",
      "wood-pool-model-row": "Model study pair.",
      "enfield-site-plan-sequence": "Phasing plan sequence.",
      "cookhouse-map": "Reference and program map.",
      "cookhouse-plans": "Plan drawing plate.",
      "cookhouse-study-pair": "Study model pair.",
      "cookhouse-model-pair": "Model sequence.",
      "cookhouse-dark-grid": "Material and atmosphere studies.",
      "deconstruct-plan-elevation-pair": "Plan and elevation plate.",
      "deconstruct-front-back-pair": "Elevation pair.",
      "deconstruct-crossfade": "Assembly overlay study."
    };

    if (layout === "cookhouse-map" && image.className === "reference") return "Curanto preparation reference.";
    if (layout === "cookhouse-map" && image.className === "diagram") return "Program movement diagram.";
    if (layoutLabels[layout] && /^(board\s*\d+|hero\s*\d*|curanto\s+\d+\s+reg)$/i.test(sourceLabel)) {
      return layoutLabels[layout];
    }

    if (sourceLabel && !isPlaceholderCaption(sourceLabel)) return `${sourceLabel}.`;

    return layoutLabels[layout] || "";
  }

  function isPlaceholderCaption(caption) {
    const normalized = String(caption || "")
      .trim()
      .replace(/\s+/g, " ")
      .replace(/[._-]+$/g, "")
      .toLowerCase();

    return /^(hero|hero \d+|image|image \d+|project hero|project atmosphere|interior atmosphere|exterior atmosphere|presentation image)$/.test(normalized);
  }

  function humanizeMediaName(src) {
    const filename = String(src)
      .split(/[\\/]/)
      .pop()
      .replace(/\.[^.]+$/, "")
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .replace(/[_-]+/g, " ")
      .replace(/\b(andrew|wheat|ajw288)\b/gi, " ")
      .replace(/\bproblem\s+\d+[a-z]?\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!filename || /^[\d\s]+$/.test(filename) || /^fp\d+$/i.test(filename)) return "";

    return filename
      .split(" ")
      .map((word) => {
        if (/^(doas|erv|cav|gshp|pdf|svg|png|jpg|iso|axon)$/i.test(word)) return word.toUpperCase();
        if (/^[A-Z0-9]+$/.test(word)) return word;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(" ");
  }

  function projectStoryFrame(project, image, index) {
    const layout = image.layout || "image";
    const media = layout === "union-thesis"
      ? unionThesis(image)
      : layout === "union-hours"
      ? `<div class="institution-timeline">${projectMedia(project, image.src, image.caption)}<dl class="institution-hours"><div><dt>Museum</dt><dd>7 am – 11 pm</dd></div><div><dt>Archives</dt><dd>3 pm – 9 am</dd></div></dl></div>`
      : layout === "union-axon"
      ? unionAxon(project, image)
      : layout === "wood-pool-floor-plans"
      ? woodPoolPlans(project, image)
      : layout === "union-plans"
      ? unionPlans(project, image)
      : layout === "hunters-context-animation"
      ? huntersPointAnimation(project)
      : layout === "hunters-native-parti"
      ? huntersNativeParti(project, image)
      : layout === "hunters-complete-diagram"
      ? huntersCompleteDiagram(project, image)
      : layout === "ncsu-process-row"
      ? ncsuProcessRow(project, image)
      : layout === "wood-pool-iso-large"
      ? woodPoolSiteIso(project, image)
      : layout === "wood-pool-mech-system"
      ? woodPoolMechSystem(project, image)
      : layout === "enfield-atlas"
      ? enfieldAtlas(project, image)
      : image.text
      ? projectStoryText(image)
      : Array.isArray(image.items)
        ? `<div class="project-story-board">${image.items
            .map(
              (item, itemIndex) => `
                <div class="project-story-item project-story-item--${escapeHtml(item.className || "item")}" style="--item-index: ${itemIndex}">
                  ${
                    item.text
                      ? `<p>${escapeHtml(item.text).replace(/\n/g, "<br>")}</p>`
                      : projectMedia(project, item.src, item.caption || image.caption || project.title, item.mobileSrc)
                  }
                  ${item.label ? `<p class="project-story-item-label">${escapeHtml(item.label)}</p>` : ""}
                  ${item.text ? "" : projectStoryItemCaption(inferredStoryCaption(item, layout))}
                </div>
              `
            )
            .join("")}</div>`
        : projectMedia(project, image.src, image.caption || project.title, image.mobileSrc);

    const revealClass = layout === "hunters-context-animation" ? "" : " reveal";
    const caption = "";

    return `
      <figure class="project-story-frame ${escapeHtml(projectStoryFrameClasses(layout))}${revealClass}" style="--story-index: ${index}">
        ${media}
        ${caption}
      </figure>
    `;
  }

  function unionThesis(image) {
    // The two diagrams share a section line and preserve the proportions of the siting study.
    const citySection = (description, shapes) => `
      <svg viewBox="50 75 850 390" role="img" aria-label="${escapeHtml(description)}">
        <g fill="none" stroke="currentColor" stroke-width="3">
          <path d="M89 318H861" stroke-width="8"/>
          ${shapes}
        </g>
      </svg>`;
    return `<div class="union-thesis">
      <p>${escapeHtml(image.statement)}</p>
      <div class="union-parti">
        ${citySection("The museum above the living city, with infrastructure below ground.", `
          <path d="M183 318V113H765V318" stroke-dasharray="11 8"/>
          <path d="M183 216V113H765V216Z"/>
          <path d="M183 318V421H765V318" stroke-width="8" stroke-linejoin="round"/>
          <text x="474" y="184">museum of the city</text>
          <text x="474" y="274">living city</text>
          <text x="474" y="389">infrastructural city</text>`)}
        ${citySection("The museum extends below the street to meet the infrastructure of the city.", `
          <path d="M183 216V113H765V216 M310 216H382V318" stroke-dasharray="11 8"/>
          <path d="M183 318V216H310V318 H510 V113H638V216H765V421H183Z" fill="white" stroke="none"/>
          <path d="M183 318V216H310V318H510V113H638V216H765V318"/>
          <path d="M183 318V216H310V318H510 M183 318V421H765V318" stroke-width="8" stroke-linejoin="round"/>
          <text x="350" y="176">living city</text>
          <text x="627" y="254">museum of</text>
          <text x="627" y="302">the city</text>
          <text x="415" y="389">infrastructural city</text>`)}
      </div>
    </div>`;
  }


  function unionAxon(project, image) {
    return `<div class="union-axon">
      ${projectMedia(project, image.src, image.caption)}
      <div>${image.notes.map(([title, text]) =>
        `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></section>`
      ).join("")}</div>
    </div>`;
  }

  function woodPoolPlans(project, image) {
    // Keep section references 1–9 reserved, including rooms outside these cuts.
    const spaces = {
      2: "Cafe lounge", 3: "Cafe", 5: "Spectator lounge", 6: "Open-air corridor",
      7: "Open showers", 8: "Lap pool", 10: "Paddling pool", 11: "Pump room",
      12: "Changing rooms", 13: "Open lockers", 14: "Shower rooms", 15: "WC",
      16: "Courtyard", 17: "Light well", 18: "Lobby", 19: "Check-in",
      20: "Corridor seating", 21: "Mechanical", 22: "Preparation", 23: "Storage",
      24: "Loading bay", 25: "Meeting room", 26: "Director’s office", 27: "Kitchen",
      28: "Office", 29: "Outdoor spectator seating", 30: "Gym lockers and changing rooms", 31: "Gym"
    };
    // Register each export to the ground floor's grid. Marks are in sheet coordinates:
    // room number, centre x/y, original lettering bounds and optional rotation.
    const sheets = [
      { width: 540, height: 720, x: 85.7, y: -6.15, scale: 0.898,
        marks: [[7,294,303,21,4,-15],[8,343,408,14,5,-15],[10,391,593,20,5,-15],
          [11,239,580,16,5,-15],[12,294,222,22,4,-15],[13,336,231,12,7,-15],
          [14,312,170,20,5,-15],[15,250,187,19,5,-15],[16,190,280,16,7],[17,365,173,15,5,-15]] },
      { width: 650, height: 666.25, x: 0, y: 0, scale: 1,
        marks: [[2,185,327],[3,183,360,21,8],[6,352,262,34,15,-15],[8,395,362],[10,438,523],
          [15,176,291,12,7],[18,180,76,22,8],[19,223,82,32,7],[20,222,248,58,8,-90],
          [21,333,189,21,8,-15],[22,187,401,20,7],[23,190,514,34,15],[24,190,555,29,15]] },
      { width: 650, height: 888.3333, x: 86.15, y: -1.9, scale: 0.75,
        marks: [[5,352,346,68,10,-15],[15,130,406,14,8],[25,92,81,16,14],[26,127,72,33,16],
          [27,163,76,23,8],[28,192,120,16,8],[28,192,152,22,8],[29,120,326,39,23],
          [30,129,533,59,16],[31,146,660,18,9]] }
    ];
    return `<div class="union-plans pool-plans" role="radiogroup" aria-label="Wood Street Pool floor plans">
      ${image.items.map((item, i) => {
        const {width, height, x, y, scale, marks} = sheets[i];
        const ids = [...new Set(marks.map(mark => mark[0]))].sort((a,b) => a-b);
        const src = i === 2 ? "/assets/images/optimized/fp3-9d1f59fba7.webp" : optimizedSrc(project.imageBase + item.src);
        return `<input type="radio" name="pool-level" id="pool-level-${i}" aria-controls="pool-plan-${i}"${i === 1 ? " checked" : ""}>
          <label for="pool-level-${i}">${escapeHtml(item.label)}</label>
          <div class="union-plan" id="pool-plan-${i}">
            <div class="pool-drawing">
              <img class="project-lightbox-trigger" loading="lazy" decoding="async" width="${width}" height="${height}" src="${encodeURI(src)}" alt="${escapeHtml(item.caption)}" tabindex="0" role="button" aria-label="Enlarge ${escapeHtml(item.caption)}"
                style="left:${x/6.5}%;top:${y/6.4}%;width:${width*scale/6.5}% !important;aspect-ratio:${width}/${height}">
              <svg viewBox="0 0 650 640" aria-hidden="true">
                <g transform="translate(${x} ${y}) scale(${scale})">
                  ${i === 0 ? '<g fill="#e6f2ff" style="mix-blend-mode:multiply"><path d="M266.5 331.7L365.3 305.2 415.1 490 316 516.6Z"/><circle cx="389.7" cy="590.5" r="47.8"/></g>' : ""}
                  ${i === 1 ? '<rect transform="translate(336.5 203.25) rotate(-15)" x="-12" y="-6.5" width="24" height="13" fill="white"/>' : ""}
                  ${marks.map(([id,cx,cy,w,h,angle=0]) => w ? `<rect transform="translate(${cx} ${cy}) rotate(${angle})" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${i===0 && (id===8 || id===10) ? '#e6f2ff' : 'white'}"/>` : "").join("")}
                </g>
              </svg>
              ${marks.map(([id,cx,cy]) => `<span class="pool-number" aria-hidden="true" style="left:${(x+cx*scale)/6.5}%;top:${(y+cy*scale)/6.4}%">${id}</span>`).join("")}
            </div>
            <dl class="pool-key">${ids.map(id => `<div><dt>${id}</dt><dd>${spaces[id]}</dd></div>`).join("")}</dl>
          </div>`;
      }).join("")}
      <div class="pool-scale" aria-label="Graphic scale in feet and north arrow"><img loading="lazy" decoding="async" src="${encodeURI(optimizedSrc(project.imageBase + image.items[1].src))}" alt="Scale in feet: 3, 9, 18, 30, 48. North is up."></div>
    </div>`;
  }

  function unionPlans(project, image) {
    return `<div class="union-plans" role="radiogroup" aria-label="Museum floor plans">
      ${image.items.map((item, index) => `
        <input type="radio" name="museum-level" id="museum-level-${index}" aria-controls="museum-plan-${index}"${index === 0 ? " checked" : ""}>
        <label for="museum-level-${index}">${escapeHtml(item.label)}</label>
        <div class="union-plan" id="museum-plan-${index}">
          ${projectMedia(project, item.src, item.caption)}
          <p>${escapeHtml(item.note)}</p>
        </div>`).join("")}
    </div>`;
  }


  function huntersNativeParti(project, image) {
    const labels = [
      ["walls-title", "<strong>ARTICULATED WALLS</strong>"],
      ["walls-copy", "Articulated interior walls create a porch condition,<br>reducing percieved linearity of the corridor"],
      ["corridor", "Corridor"], ["porch", "Porch"],
      ["landings-title", "<strong>LAYERED LANDINGS AND WORKSHOPS</strong>"],
      ["landings-copy", "Workshops and landings are dispersed and<br>layered throughout the undulating circulation path,<br>generating varying levels of visibility, interaction,<br>and formality of use."],
      ["landing", "Landing"], ["workshop", "Workshop"],
      ["garden-title", "<strong>FIGURE GROUND GARDEN</strong>"],
      ["garden-copy", "On the ground floor, a meandering circulation pattern occurs, where<br>vendor stalls, workshops and community services such as a cafe, library<br>and gym are scattered between greenspaces."],
      ["garden-copy-two", "A central plaza intruduces a cruciform axis to the site, inviting overlap of<br>movement between the neighborhood, and the green corridor."],
      ["vendors", "Vendors / Services"], ["greenspace", "Greenspace"]
    ];
    const label = Object.fromEntries(labels);
    const mobileCopy = (key) => label[key].replace(/<br>/g, " ");
    const mobileMark = (kind, key) => `<div class="hunters-mobile-mark"><span class="hunters-mobile-swatch hunters-mobile-swatch--${kind}" aria-hidden="true"></span><span>${label[key]}</span></div>`;
    return `<div class="hunters-native-parti-scroll"><div class="project-story-board hunters-native-parti-board">
      ${projectMedia(project, image.src, image.caption || project.title)}
      ${labels.map(([key, html]) => `<div class="hunters-native-parti-label hunters-native-parti-label--${key}">${html}</div>`).join("")}
    </div></div>
    <div class="hunters-mobile-composition hunters-mobile-composition--parti">
      <div class="hunters-mobile-art hunters-mobile-art--parti">${projectMedia(project, image.src, image.caption || project.title)}</div>
      <div class="hunters-mobile-keys">
        <section class="hunters-mobile-key"><h3>${label["walls-title"]}</h3><p>${mobileCopy("walls-copy")}</p><div class="hunters-mobile-marks">${mobileMark("corridor", "corridor")}${mobileMark("porch", "porch")}</div></section>
        <section class="hunters-mobile-key"><h3>${label["landings-title"]}</h3><p>${mobileCopy("landings-copy")}</p><div class="hunters-mobile-marks">${mobileMark("landing", "landing")}${mobileMark("workshop", "workshop")}</div></section>
        <section class="hunters-mobile-key"><h3>${label["garden-title"]}</h3><p>${mobileCopy("garden-copy")}</p><p>${mobileCopy("garden-copy-two")}</p><div class="hunters-mobile-marks">${mobileMark("vendors", "vendors")}${mobileMark("greenspace", "greenspace")}</div></section>
      </div>
    </div>`;
  }

  function huntersCompleteDiagram(project, image) {
    const stages = [
      ["1. INDUSTRIAL PRODUCTION", "c. 1900s-1970s", "Linear infrastructure and heavy industry organized by rail",
        ["Historic Rail Lines", 96, 158], ["Current Site", 96, 199.5]],
      ["2. SCATTERED CONSUMPTION", "c. 2000s-PRESENT", "Rail removed, industry fragmented. Consumption becomes dispersed and people move across the neighborhood",
        ["Retail / Coffee / Services", 94.8, 382], ["Pedestrian Movement", 94.8, 421.5]],
      ["3. INTERWOVEN PRODUCTION + LIVING", "FUTURE", "Production, consumption, and residence co-located within a continuous spatial framework. Movement no longer disperses activity, but thickens it.",
        ["Nodes of Overlap", 90.4, 607.5], ["Continuity + Connections", 90.4, 647.5]]
    ];
    const places = ["Typical Low-Rise Residential", "St. Mary Roman Catholic", "Hunters Point Com. Park", "Andrews Grove Playground", "Private Rooftop Parks", "Queens Public Library"];
    // Read the original symbols directly from the 12:7 print, in 1296 x 756 sheet coordinates.
    const source = escapeHtml(encodeURI(optimizedSrc(project.imageBase + image.src)));
    const symbol = (x, y, w, h) => {
      const size = `${129600 / w}% ${75600 / h}%`;
      const position = `${100 * (x - w/2) / (1296-w)}% ${100 * (y - h/2) / (756-h)}%`;
      return `<span aria-hidden="true" style="aspect-ratio:${w}/${h};background-size:${size};background-position:${position}"></span>`;
    };
    const mark = ([text, x, y]) => `<div class="hp-mark">${symbol(x,y,56,20)}<span>${escapeHtml(text)}</span></div>`;
    return `<div class="project-story-board hp-context" data-hp-sheet="${source}">
      <div class="hp-stages">
        ${stages.map(([heading, date, text, ...marks]) => `<section>
          <strong>${heading}</strong><div>${date}</div>
          <p>${text}</p><div class="hp-marks">${marks.map(mark).join("")}</div>
        </section>`).join("")}
      </div>
      <div class="hp-map">${projectMedia(project, image.src, image.caption || project.title)}</div>
      <div class="hp-analysis">
        <ol aria-label="Site locations">${places.map((place, i) =>
          `<li><span>${escapeHtml(place)}</span>${symbol(1236.5,176.5 + i * 20.25,18,18)}</li>`).join("")}</ol>
        <div class="hp-metrics">
          <strong>Surface Deviation From Mean Temp</strong>
          <div class="hp-meter">&lt; - 8° C ${symbol(1136,367.5,174,10)} &gt; 8° C</div>
          <strong>Annualized Foot Traffic</strong>
          <div class="hp-meter">Low ${symbol(1136,406.5,174,10)} High</div>
        </div>
        <p>High heat exposure coincides with sustained foot traffic, revealing a gap between environmental performance and urban activity. The project leverages this condition to introduce a shaded, productive corridor that improves comfort while supporting co-located use.</p>
      </div>
    </div>`;
  }

  function ncsuProcessRow(project, process) {
    const items = Array.isArray(process.items) ? process.items : [];
    return `
      <div class="ncsu-process-area">
        <div class="ncsu-process-copy">
          ${process.heading ? `<h2>${escapeHtml(process.heading)}</h2>` : ""}
          ${process.text ? `<p>${escapeHtml(process.text)}</p>` : ""}
        </div>
        <div class="ncsu-process-images">
          ${items
            .map(
              (item) => `
                <div class="ncsu-process-image">
                  ${projectMedia(project, item.src, item.caption || process.heading || project.title)}
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function enfieldAtlasImage(project, src, alt) {
    const originalSrc = /^(?:assets\/|\/|[a-z]+:|\/\/)/i.test(src)
      ? src
      : `${project.imageBase || ""}${src}`;
    const imageSrc = optimizedSrc(originalSrc);
    const dimensionAttrs = imageDimensionAttrs(imageSrc) || imageDimensionAttrs(originalSrc);
    return `<img src="${escapeHtml(encodeURI(imageSrc))}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" data-image-skeleton${dimensionAttrs}>`;
  }

  function enfieldAtlas(project, atlas) {
    const groups = Array.isArray(atlas.groups) ? atlas.groups : [];
    return `
      <div class="enfield-atlas">
        <header class="enfield-atlas-intro">
          ${atlas.heading ? `<h2>${escapeHtml(atlas.heading)}</h2>` : ""}
          ${atlas.text ? `<p>${escapeHtml(atlas.text)}</p>` : ""}
        </header>
        <div class="enfield-atlas-groups">
          ${groups
            .map(
              (group) => `
                <section class="enfield-atlas-group" aria-labelledby="enfield-atlas-${escapeHtml(
                  group.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
                )}">
                  <h3 id="enfield-atlas-${escapeHtml(
                    group.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
                  )}">${escapeHtml(group.heading)}</h3>
                  <div class="enfield-atlas-cards">
                    ${(Array.isArray(group.items) ? group.items : [])
                      .map((item) => {
                        const sources = Array.isArray(item.srcs) ? item.srcs : [item.src];
                        return `
                          <figure class="enfield-atlas-card" tabindex="0">
                            <div class="enfield-atlas-media${sources.length > 1 ? " enfield-atlas-media--pair" : ""}">
                              ${sources
                                .filter(Boolean)
                                .map((src, sourceIndex) =>
                                  enfieldAtlasImage(
                                    project,
                                    src,
                                    sources.length > 1
                                      ? `${item.caption} Drawing ${sourceIndex + 1}.`
                                      : item.caption
                                  )
                                )
                                .join("")}
                            </div>
                            <figcaption>${escapeHtml(item.caption || "")}</figcaption>
                          </figure>
                        `;
                      })
                      .join("")}
                  </div>
                </section>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function workFadeOrder(items) {
    const ids = items.map((project) => project.id);
    return ids
      .map((id) => ({ id, sort: seededHash(id) }))
      .sort((a, b) => a.sort - b.sort)
      .map((item) => item.id);
  }

  function seededHash(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function huntersPointAnimation(project) {
    const layerBase = `${project.imageBase || ""}animation-layers/`;
    const image = (className, src, alt, attrs = "") => `
      <img class="${className}" src="${escapeHtml(sitePath(layerBase + src))}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" data-image-skeleton ${attrs}>
    `;

    return `
      <div class="hunters-diagram-scroll" data-hunters-diagram-scroll data-layer-base="${escapeHtml(layerBase)}">
        <div class="hunters-diagram-sticky">
          <div class="hunters-diagram-stage" data-hunters-diagram-stage>
            ${image("hunters-diagram-reference", "full-diagram-reference.png", "Full Hunter's Point reference diagram", "data-final-reference")}

            ${image("hunters-diagram-layer hunters-diagram-layer--raster", "industrial-production-step-1.png", "", "data-raster-layer=\"industrial\"")}
            ${image("hunters-diagram-layer hunters-diagram-layer--text hunters-diagram-layer--text-industrial", "industrial-production-step-1.png", "", "data-text-layer=\"industrial\"")}

            ${image("hunters-diagram-layer hunters-diagram-layer--raster", "scattered-consumption-step-2.png", "", "data-raster-layer=\"scattered\"")}
            ${image("hunters-diagram-layer hunters-diagram-layer--text hunters-diagram-layer--text-scattered", "scattered-consumption-step-2.png", "", "data-text-layer=\"scattered\"")}

            ${image("hunters-diagram-layer hunters-diagram-layer--raster hunters-diagram-layer--base", "site-base.png", "", "data-raster-layer=\"base\"")}

            ${image("hunters-diagram-layer hunters-diagram-layer--raster", "site-information-step-3.png", "", "data-raster-layer=\"info\"")}
            ${image("hunters-diagram-layer hunters-diagram-layer--text hunters-diagram-layer--text-info", "site-information-step-3.png", "", "data-text-layer=\"info\"")}

            ${image("hunters-diagram-layer hunters-diagram-layer--raster", "interwoven-production-step-4.png", "", "data-raster-layer=\"interwoven\"")}
            ${image("hunters-diagram-layer hunters-diagram-layer--text hunters-diagram-layer--text-interwoven", "interwoven-production-step-4.png", "", "data-text-layer=\"interwoven\"")}

            ${image("hunters-diagram-final", "full-diagram-reference.png", "", "data-final-layer")}
          </div>
        </div>
      </div>
    `;
  }

  function initHuntersPointAnimation() {
    const scrollArea = document.querySelector("[data-hunters-diagram-scroll]");
    if (!scrollArea) return;

    const finalLayer = scrollArea.querySelector("[data-final-layer]");
    const layerBase = scrollArea.dataset.layerBase || "";
    const layerConfigs = [
      {
        id: "industrial",
        start: 0.025,
        end: 0.225
      },
      {
        id: "scattered",
        start: 0.19,
        end: 0.405
      },
      {
        id: "base",
        start: 0.37,
        end: 0.565
      },
      {
        id: "info",
        start: 0.535,
        end: 0.745
      },
      {
        id: "interwoven",
        start: 0.715,
        end: 0.925
      }
    ];

    const layers = new Map();
    let ticking = false;
    let ready = false;

    layerConfigs.forEach((config) => {
      layers.set(config.id, {
        config,
        vector: scrollArea.querySelector(`[data-svg-layer="${config.id}"]`),
        raster: scrollArea.querySelector(`[data-raster-layer="${config.id}"]`),
        textRaster: scrollArea.querySelector(`[data-text-layer="${config.id}"]`),
        lines: [],
        reveals: [],
        arrowheads: new Set()
      });
    });

    Promise.all(layerConfigs.filter((config) => config.svg).map(loadSvgLayer))
      .then(() => {
        ready = true;
        update();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate, { passive: true });
      })
      .catch(() => {
        if (finalLayer) finalLayer.style.opacity = "1";
      });

    async function loadSvgLayer(config) {
      const layer = layers.get(config.id);
      if (!layer?.vector) return;

      const source = window.HP_ANIMATION_SVGS?.[config.id] || await fetchSvg(config.svg);
      const parsed = new DOMParser().parseFromString(source, "image/svg+xml");
      const svg = document.importNode(parsed.documentElement, true);
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      svg.setAttribute("aria-hidden", "true");
      layer.vector.appendChild(svg);

      const defs = ensureDefs(svg);
      const dynamicGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      dynamicGroup.classList.add("hp-vector-dynamic");
      svg.appendChild(dynamicGroup);

      const candidates = Array.from(svg.querySelectorAll("path, line, polyline")).flatMap((element) => {
        if (!isAnimatedLine(element, config)) return [];
        const length = getElementLength(element);
        if (!length) return [];
        return [{
          element,
          length,
          start: getPointAt(element, 0),
          end: getPointAt(element, length),
          center: getElementCenter(element)
        }];
      });

      const arrowsByElement = new Map();
      candidates.forEach((candidate) => {
        const arrows = findEndpointArrowheads(candidate, candidates);
        arrowsByElement.set(candidate.element, arrows);
        if (arrows.start) layer.arrowheads.add(arrows.start.element);
        if (arrows.end) layer.arrowheads.add(arrows.end.element);
      });

      candidates.forEach((candidate, index) => {
        if (layer.arrowheads.has(candidate.element)) {
          candidate.element.style.opacity = "0";
          return;
        }

        candidate.element.style.opacity = "0";
        layer.lines.push(createDynamicLine(candidate, arrowsByElement.get(candidate.element), dynamicGroup, defs, index));
      });

      Array.from(svg.querySelectorAll("path, line, polyline, polygon, rect, circle, ellipse, text")).forEach((element) => {
        if (element.tagName.toLowerCase() === "text") {
          element.style.opacity = "0";
          return;
        }
        if (layer.arrowheads.has(element)) return;
        if (isAnimatedLine(element, config)) return;

        if (isVisibleElement(element)) {
          element.classList.add("hp-vector-reveal");
          layer.reveals.push(element);
        }
      });
    }

    async function fetchSvg(url) {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Could not load ${url}`);
      return response.text();
    }

    function isAnimatedLine(element, config) {
      const tag = element.tagName.toLowerCase();
      if (!["path", "line", "polyline"].includes(tag)) return false;
      const stroke = normalizeSvgColor(element.getAttribute("stroke"));
      const strokeWidth = Number.parseFloat(element.getAttribute("stroke-width") || "0");
      if (!stroke || stroke === "none" || strokeWidth <= 0) return false;
      return config.lineColors.includes(stroke);
    }

    function isVisibleElement(element) {
      const fill = normalizeSvgColor(element.getAttribute("fill"));
      const stroke = normalizeSvgColor(element.getAttribute("stroke"));
      const hasVisibleFill = fill && fill !== "none" && fill !== "#ffffff";
      const hasVisibleStroke = stroke && stroke !== "none" && stroke !== "#ffffff";
      return hasVisibleFill || hasVisibleStroke;
    }

    function ensureDefs(svg) {
      let defs = svg.querySelector("defs");
      if (!defs) {
        defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        svg.insertBefore(defs, svg.firstChild);
      }
      return defs;
    }

    function createDynamicLine(candidate, arrows, group, defs, index) {
      const stroke = candidate.element.getAttribute("stroke") || "currentColor";
      const strokeWidth = Number.parseFloat(candidate.element.getAttribute("stroke-width") || "1") || 1;
      const markerId = ensureArrowMarker(defs, stroke, strokeWidth, index);
      const left = createSegmentPath(candidate.element);
      const right = createSegmentPath(candidate.element);

      if (arrows?.start) left.setAttribute("marker-end", `url(#${markerId})`);
      if (arrows?.end) right.setAttribute("marker-end", `url(#${markerId})`);

      group.appendChild(left);
      group.appendChild(right);

      return {
        source: candidate.element,
        length: candidate.length,
        left,
        right
      };
    }

    function createSegmentPath(source) {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      [
        "stroke",
        "stroke-width",
        "stroke-opacity",
        "stroke-linecap",
        "stroke-linejoin",
        "stroke-dasharray",
        "stroke-dashoffset",
        "vector-effect"
      ].forEach((name) => {
        const value = source.getAttribute(name);
        if (value !== null) path.setAttribute(name, value);
      });
      path.classList.add("hp-vector-segment");
      path.setAttribute("fill", "none");
      return path;
    }

    function ensureArrowMarker(defs, stroke, strokeWidth, index) {
      const normalizedStroke = normalizeSvgColor(stroke).replace(/[^a-z0-9]/gi, "");
      const markerId = `hp-arrow-${normalizedStroke || "line"}-${String(strokeWidth).replace(".", "-")}-${index}`;
      if (defs.querySelector(`#${window.CSS?.escape ? CSS.escape(markerId) : markerId}`)) return markerId;

      const size = Math.max(6, strokeWidth * 7.5);
      const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
      marker.setAttribute("id", markerId);
      marker.setAttribute("viewBox", `${-size} ${-size} ${size * 1.25} ${size * 2}`);
      marker.setAttribute("markerWidth", String(size * 1.25));
      marker.setAttribute("markerHeight", String(size * 2));
      marker.setAttribute("refX", "0");
      marker.setAttribute("refY", "0");
      marker.setAttribute("orient", "auto");
      marker.setAttribute("markerUnits", "userSpaceOnUse");

      const arrow = document.createElementNS("http://www.w3.org/2000/svg", "path");
      arrow.setAttribute("d", `M ${-size} ${-size * 0.42} L 0 0 L ${-size} ${size * 0.42}`);
      arrow.setAttribute("fill", "none");
      arrow.setAttribute("stroke", stroke);
      arrow.setAttribute("stroke-width", String(strokeWidth));
      arrow.setAttribute("stroke-linecap", "round");
      arrow.setAttribute("stroke-linejoin", "round");
      marker.appendChild(arrow);
      defs.appendChild(marker);

      return markerId;
    }

    function findEndpointArrowheads(candidate, candidates) {
      if (candidate.length < 34) return { start: null, end: null };

      const arrowCandidates = candidates.filter((item) =>
        item.element !== candidate.element &&
        item.length <= 62 &&
        item.length >= 4
      );

      return {
        start: nearestArrow(candidate.start, arrowCandidates),
        end: nearestArrow(candidate.end, arrowCandidates)
      };
    }

    function nearestArrow(point, arrowCandidates) {
      let nearest = null;
      let nearestDistance = Number.POSITIVE_INFINITY;
      arrowCandidates.forEach((candidate) => {
        const distance = pointDistance(point, candidate.center);
        if (distance < nearestDistance) {
          nearest = candidate;
          nearestDistance = distance;
        }
      });
      return nearestDistance <= 36 ? nearest : null;
    }

    function update() {
      ticking = false;
      if (!ready) return;

      const progress = reduceMotion ? 1 : getScrollProgress();

      layerConfigs.forEach((config) => {
        const layer = layers.get(config.id);
        if (!layer) return;
        updateLayer(layer, stageProgress(progress, config.start, config.end));
      });

      if (finalLayer) finalLayer.style.opacity = String(easeInOutCubic(stageProgress(progress, 0.93, 1)));
    }

    function updateLayer(layer, local) {
      const { config, vector, raster, textRaster, lines, reveals } = layer;

      if (config.id === "base") {
        if (raster) raster.style.opacity = String(easeOutCubic(local));
        return;
      }

      if (textRaster) textRaster.style.opacity = String(easeOutCubic(stageProgress(local, 0.02, 0.2)));

      const exactOpacity = easeInOutCubic(stageProgress(local, 0.12, 1));
      if (vector) vector.style.opacity = String(clamp(1 - exactOpacity, 0, 1));
      if (raster) raster.style.opacity = String(exactOpacity);

      const lineProgress = easeInOutCubic(stageProgress(local, 0.2, 0.78));
      lines.forEach((line) => setCenterDraw(line, lineProgress));

      const revealBase = stageProgress(local, lines.length ? 0.3 : 0.22, 0.96);
      const revealCount = Math.max(1, reveals.length);
      reveals.forEach((element, index) => {
        const ordered = orderedProgress(revealBase, index, revealCount);
        const opacity = easeOutCubic(ordered);
        element.style.opacity = String(opacity);
        element.style.transform = `scale(${0.975 + opacity * 0.025})`;
      });
    }

    function setCenterDraw(line, progress) {
      const length = line.length;
      if (!length) return;

      if (progress <= 0.001) {
        line.left.setAttribute("d", "");
        line.right.setAttribute("d", "");
        return;
      }

      const center = length / 2;
      const half = center * clamp(progress, 0, 1);
      line.left.setAttribute("d", segmentPath(line.source, center, center - half));
      line.right.setAttribute("d", segmentPath(line.source, center, center + half));
    }

    function segmentPath(source, from, to) {
      const distance = Math.abs(to - from);
      const steps = clamp(Math.ceil(distance / 16), 2, 72);
      const points = [];
      for (let index = 0; index <= steps; index += 1) {
        const amount = index / steps;
        points.push(getPointAt(source, from + (to - from) * amount));
      }
      return points
        .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(3)} ${point.y.toFixed(3)}`)
        .join(" ");
    }

    function orderedProgress(progress, index, count) {
      if (count <= 1) return clamp(progress, 0, 1);
      const staggerSpace = 0.56;
      const step = staggerSpace / Math.max(1, count - 1);
      const span = 1 - staggerSpace;
      return clamp((progress - index * step) / span, 0, 1);
    }

    function getScrollProgress() {
      const rect = scrollArea.getBoundingClientRect();
      const scrollable = Math.max(1, scrollArea.offsetHeight - window.innerHeight);
      return clamp(-rect.top / scrollable, 0, 1);
    }

    function stageProgress(progress, start, end) {
      return clamp((progress - start) / (end - start), 0, 1);
    }

    function getElementLength(element) {
      if (typeof element.getTotalLength !== "function") return 0;
      try {
        return Math.max(0, element.getTotalLength());
      } catch {
        return 0;
      }
    }

    function getPointAt(element, length) {
      const point = element.getPointAtLength(clamp(length, 0, getElementLength(element)));
      return { x: point.x, y: point.y };
    }

    function getElementCenter(element) {
      const box = element.getBBox();
      return {
        x: box.x + box.width / 2,
        y: box.y + box.height / 2
      };
    }

    function pointDistance(a, b) {
      return Math.hypot(a.x - b.x, a.y - b.y);
    }

    function normalizeSvgColor(value) {
      if (!value) return "";
      const lower = value.trim().toLowerCase();
      if (lower === "black") return "#000000";
      if (lower.length === 4 && lower.startsWith("#")) {
        return `#${lower[1]}${lower[1]}${lower[2]}${lower[2]}${lower[3]}${lower[3]}`;
      }
      return lower;
    }

    function scheduleUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  function woodPoolMechSystem(project, image) {
    const systems = Array.isArray(image.systems) ? image.systems : [];
    const paragraphs = String(image.text || "")
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");

    return `
      <div class="wood-mech-system">
        <article class="wood-mech-notes">
          ${image.heading ? `<p class="project-story-text-label">${escapeHtml(image.heading)}</p>` : ""}
          ${paragraphs}
        </article>
        <figure class="wood-mech-axon">
          ${projectImage(project, image.src, image.caption || "Mechanical axonometric", "", image.mobileSrc)}
        </figure>
        <dl class="wood-mech-key">
          ${systems
            .map(
              (system) => `
                <div>
                  <dt><span style="--system-color: ${escapeHtml(system.color)}"></span>${escapeHtml(system.name)}</dt>
                  ${system.description ? `<dd>${escapeHtml(system.description)}</dd>` : ""}
                </div>
              `
            )
            .join("")}
        </dl>
      </div>
    `;
  }

  function projectStoryText(image) {
    const paragraphs = String(image.text || "")
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
      .join("");

    return `
      <article class="project-story-text project-question-subtitle">
        ${image.heading ? `<h2 class="story-heading">${escapeHtml(image.heading)}</h2>` : ""}
        ${paragraphs}
      </article>
    `;
  }

  function woodPoolSiteIso(project, image) {
    const markers = [
      { number: "1", x: 70.5, y: 55.5 },
      { number: "2", x: 57.3, y: 52.9 },
      { number: "3", x: 49.7, y: 53.4 },
      { number: "4", x: 49.1, y: 37.5 },
      { number: "5", x: 37.2, y: 55.3 },
      { number: "6", x: 38.3, y: 34.6 },
      { number: "7", x: 30.2, y: 8.6 },
      { number: "8", x: 12.7, y: 73.2 },
      { number: "9", x: 79.8, y: 21.2 }
    ];
    const key = [
      "Ithaca Skate Park",
      "Wood Street Cafe",
      "Rooftop Exercise Lawn",
      "Community Garden",
      "Native Pollinator Garden",
      "Existing Oak Grove",
      "Subsidized Apartments",
      "Senior Care Homes",
      "Goodwill"
    ];

    return `
      <div class="wood-site-iso">
        <div class="wood-site-iso-drawing">
          ${projectImage(project, image.src, image.caption || "Wood Street Pool site iso")}
          ${markers.map((marker) => `
            <span class="wood-site-marker" style="--x:${marker.x}%;--y:${marker.y}%;">${marker.number}</span>
          `).join("")}
          <span class="wood-site-route-label wood-site-route-label--pedestrian">Pedestrian Path</span>
          <span class="wood-site-route-label wood-site-route-label--bus">Bus Line</span>
        </div>
        <aside class="wood-site-key" aria-label="Wood Street Pool site key">
          <h2>Site Key</h2>
          <ol>
            ${key.map((item, index) => `
              <li><span>${index + 1}</span>${escapeHtml(item)}</li>
            `).join("")}
          </ol>
          <div class="wood-site-scores" aria-label="Site mobility scores">
            <div><strong>91</strong><span>walk<br>score</span></div>
            <div><strong>89</strong><span>bike<br>score</span></div>
            <div><strong>55</strong><span>transit<br>score</span></div>
          </div>
        </aside>
      </div>
    `;
  }

  function projectDisplayName(project) {
    return (projectSeo[project.id]?.title || project.title).replace(" | Andrew Wheat", "");
  }

  function imagePreviewCaption(value) {
    return String(value || "")
      .replace(/\s+by\s+Andrew Wheat\b/gi, "")
      .replace(/Andrew Wheat(?:[\s_-]*ajw\d+)?/gi, "")
      .replace(/ajw\d+/gi, "")
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([,.;:])/g, "$1")
      .trim();
  }

  function projectImageAlt(project, src, alt = "") {
    const supplied = String(alt || "").trim();
    if (project.id === "union-square-museum" && supplied) return supplied;
    const genericAlt =
      !supplied ||
      supplied === project.title ||
      supplied === `${project.title} hero image` ||
      supplied === `${project.title} opening image` ||
      isPlaceholderCaption(supplied);
    if (!genericAlt) {
      const clean = supplied.replace(/\.$/, "");
      if (/by Andrew Wheat$/i.test(clean) || clean.toLowerCase().includes(projectDisplayName(project).toLowerCase())) return clean;
      return `${projectDisplayName(project)} ${clean.charAt(0).toLowerCase()}${clean.slice(1)} by Andrew Wheat`;
    }

    const mediaName = humanizeMediaName(src).toLowerCase();
    return `${projectDisplayName(project)} ${mediaName || "architecture project image"} by Andrew Wheat`;
  }

  function imageDimensionAttrs(src) {
    const dimensions = imageDimensions[src] || imageDimensions[src.split("?")[0]];
    if (!Array.isArray(dimensions)) return "";
    const [width, height] = dimensions;
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return "";
    return ` width="${Math.round(width)}" height="${Math.round(height)}"`;
  }

  function projectImage(project, src, alt = "", className = "", mobileSrc = "", priority = false) {
    const originalSrc = src.includes("/") ? src : `${project.imageBase || ""}${src}`;
    const imageSrc = optimizedSrc(originalSrc);
    const imageClass = `project-lightbox-trigger${className ? ` ${className}` : ""}`;
    const imageAlt = projectImageAlt(project, src, alt);
    const label = `Open larger image: ${imageAlt}`;
    const dimensionAttrs = imageDimensionAttrs(imageSrc) || imageDimensionAttrs(originalSrc);
    const img = `<img class="${escapeHtml(imageClass)}" src="${escapeHtml(encodeURI(imageSrc))}" alt="${escapeHtml(imageAlt)}" ${priority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-image-skeleton${dimensionAttrs} tabindex="0" role="button" aria-label="${escapeHtml(label)}">`;
    if (!mobileSrc) return img;

    const mobileImageSrc = optimizedSrc(mobileSrc.includes("/") ? mobileSrc : `${project.imageBase || ""}${mobileSrc}`);
    return `<picture><source media="(max-width: 768px)" srcset="${escapeHtml(encodeURI(mobileImageSrc))}">${img}</picture>`;
  }

  function projectMedia(project, src, alt = "", mobileSrc = "") {
    const mediaSrc = optimizedSrc(src.includes("/") ? src : `${project.imageBase || ""}${src}`);
    if (/\.pdf$/i.test(src)) {
      return `
        <a class="project-file-link" href="${escapeHtml(mediaSrc)}" target="_blank" rel="noreferrer">
          <span>PDF</span>
          ${escapeHtml(alt || src)}
        </a>
      `;
    }

    return projectImage(project, src, alt, "", mobileSrc);
  }

  function optimizedSrc(src) {
    const normalizedSrc = src.startsWith("/") ? src.slice(1) : src;
    return sitePath(optimizedImages[normalizedSrc] || optimizedImages[src] || src);
  }

  function sitePath(src) {
    if (!src) return src;
    if (/^(?:[a-z]+:|#|\/\/)/i.test(src)) return src;
    return src.startsWith("/") ? src : `/${src}`;
  }

  function projectGallery(project) {
    if (Array.isArray(project.images) && project.images.length) {
      return project.images
        .map(
          (image) => `
            <figure>
              ${projectMedia(project, image.src, image.caption || project.title)}
            </figure>
          `
        )
        .join("");
    }

    return `
      <figure>${planSvg(project, project.shape)}</figure>
      <figure>${planSvg(project, "grid")}</figure>
      <figure>${planSvg(project, "strata")}</figure>
    `;
  }

  function initArchiveViews() {
    const board = document.querySelector(".project-story-frame--union-archives .project-story-board");
    if (!board) return;
    const controls = document.createElement("div");
    controls.className = "archive-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Archive drawings by Nancy Liu");
    const drawings = Array.from(board.children).filter(el => !el.classList.contains("project-story-item--archive-interior"));
    const sites = document.createElement("div");
    sites.className = "archive-controls archive-sites";
    sites.setAttribute("role", "group");
    sites.setAttribute("aria-label", "Archive location");
    let locationIndex = 0;
    let view = 0;
    function select(index) {
      view = index;
      const single = index === 2 || index === 3;
      sites.hidden = !single;
      let position = 0;
      drawings.forEach(el => {
        const matches = el.classList.contains(index === 0 ? "project-story-item--item" : "project-story-item--drawing-" + (index - 1));
        el.hidden = !matches || (single && position !== locationIndex);
        if (matches) position++;
      });
      Array.from(controls.children).forEach((button,i) => button.setAttribute("aria-pressed", String(index === i)));
      Array.from(sites.children).forEach((button,i) => button.setAttribute("aria-pressed", String(locationIndex === i)));
    }
    function addButtons(group, names, choose) {
      names.forEach((name,i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = name;
        button.addEventListener("click", () => choose(i));
        if (group === controls) button.addEventListener("pointerenter", event => {
          if (event.pointerType === "mouse") choose(i);
        });
        group.append(button);
      });
    }
    addButtons(controls, ["Context","Exploded","Plans","Sections","Detail"], select);
    addButtons(sites, ["Roosevelt Building","Colonnade Row","3181 Broadway"], i => {
      locationIndex = i;
      select(view);
    });
    board.prepend(controls, sites);
    select(0);
  }

  function initDrawingTones(root) {
    const museum = root.dataset.projectId === 'union-square-museum';
    const pool = root.querySelector('img[src*="short-section"]');
    const borinquen = root.dataset.projectId === 'borinquen-healing-center';
    if (!museum && !pool && !borinquen) return;
    // Lift gray strokes and antialiased edges while anchoring the black cut lines.
    const curves = museum ? [['mcny-site', 0.79], ['mcny-linework', 0.84]] : [];
    if (borinquen) curves.push(['bor-long', 0.74]);
    // Water spans (4403,2125) to (6143,2348) on the 7800 x 3600 sheet.
    // Scale #e6e6e6 to #e6f2ff inside the basin, preserving black ink.
    const basin = borinquen
      ? ['bor-water', 1665/3600, 2503/3456, 564/3600, 270/3456]
      : ['wood-lap-water', .56449, .59028, .22308, .06194];
    const [waterId, x, y, width, height] = basin;
    const water = (pool || borinquen) ? `
      <filter id="${waterId}" color-interpolation-filters="sRGB" primitiveUnits="objectBoundingBox" x="0" y="0" width="1" height="1">
        <feComponentTransfer in="SourceGraphic" result="water" x="${x}" y="${y}" width="${width}" height="${height}">
          <feFuncG type="linear" slope="1.052174"/>
          <feFuncB type="linear" slope="1.108696"/>
        </feComponentTransfer>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="water"/></feMerge>
      </filter>` : '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
    // The hatch repeats along x+y. Shift a clean strip by 80 source pixels
    // on each axis to cover only the printed scale on the 3200 x 1143 sheet.
    const ground = pool ? `
      <filter id="wood-ground" color-interpolation-filters="sRGB" primitiveUnits="objectBoundingBox" x="0" y="0" width="1" height="1">
        <feOffset in="SourceGraphic" dx="${-80/3200}" dy="${80/1143}" result="shifted"/>
        <feFlood x=".838" y=".848" width=".106" height=".043" result="patch"/>
        <feComposite in="SourceGraphic" in2="patch" operator="out" result="sheet"/>
        <feComposite in="shifted" in2="patch" operator="in" result="hatch"/>
        <feMerge><feMergeNode in="sheet"/><feMergeNode in="hatch"/></feMerge>
      </filter>` : '';
    svg.innerHTML = '<defs>' + water + ground + curves.map(([id, gamma]) =>
      '<filter id="' + id + '" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feComponentTransfer>' +
      ['R','G','B'].map(c => '<feFunc' + c + ' type="gamma" amplitude="1" exponent="' + gamma + '" offset="0"/>').join('') +
      '</feComponentTransfer></filter>').join('') + '</defs>';
    document.body.append(svg);
  }

  function initDrawingScales() {
    const root = document.querySelector('.project-shell, [data-selected-canvas]');
    if (!root) return;
    initDrawingTones(root);
    // Full sheet span in feet, then clockwise north from page up. No arrow on sections.
    // Registration uses the visible crop, not the browser width or image DPI.
    const sheets = [
      [/site-plan-light/,1536,60.6],
      [/plan-(one|two|three)-studio/,576,60.6],
      [/(transverse|longitudinal)-section(-studio)?\.webp/,704],
      [/pavilion-detail-studio/,72],
      [/liu-(27|33)-fine/,1248,-45],
      [/liu-37-fine/,1248,-30],
      [/liu-(28|34|38)-fine/,1248],
      // Wood Street. The three registered plan layers share one 320 ft sheet.
      [/site-plan-3a006|Wood Street Pool\/site plan/i,1152,0,[79,92,96,100]],
      [/short[- ]section/i,208,null,[85,78,97,86]],
      [/environmental[- ]section/i,800/3],
      [/short-elevation/i,240],
      [/long-elevation(?!-render)/i,336,null,[90,81,98,88]],
      [/detail-sheet - Mobile/i,32],
      [/wood-street-pool-envelope-detail/,45,null,null,true],
      [/enfield-food-pantry-envelope-detail/,28.3,null,null,true],
      // Selected Works, pp. 14–15. Perspective scale applies at the section plane.
      [/Figure Ground Plan render/i,5376,0,null,true],
      [/(Ground|Upper) Floor Plan render/i,672,-13.5],
      [/section-perspective(-render|-8e3)/i,193,null,null,true],
      [/long-site-section/i,1278,null,null,true],
      [/long-elevation-render/i,639,null,null,true],
      // Enfield print layouts and structural grid. Phasing plates are diagrams.
      [/04-23[-_ ]site/i,1769,90,null,true],
      [/05-01[-_ ]plan/i,610.13,90,null,true],
      [/main[- ]building[- ]longitudinal/i,384],
      [/transverse[- ]section/i,112.72],
      [/chapel[- ]longitudinal/i,150.19,null,null,true],
      [/pavilion section/i,106,null,null,true],
      [/CHAPEL[- ]SECTION[- ]PDF/i,90,null,null,true],
      [/detail-section-png|DETAIL SECTION png/i,41],
      // Borinquen, Arch 2101 portfolio pp. 20–24.
      [/floor-plan-317c|Borinquen Healing Center\/Floor Plan/i,960,0,[87,95.5,97.7,98.5]],
      // North up, 8971 px at 300 dpi, 1/64 inch per foot.
      [/bor-site/,8971 * 64 / 300,0],
      [/bor-full/,960], [/bor-(dining|exercise)/,256], [/bor-(pool|kitchen)/,100],
      [/Cookhouse (Lower|Upper) Floor Plan/i,88,0],
      [/curanto-(section|elevation)-(ns|ew)\.svg/i,88],
      [/\[de\]construct .*\/(plan|side-elevation|front-elevation|back-elevation)\.png/i,10.5],
      [/01-site-plans-locator/,3200*50/130,0,[4,74,11,90]],
      [/04-stage-plan/,3200*8/220,41,[86,89,98,95]]
    ];
    function keyFor(host, feet, north, approx) {
      const key = document.createElement('span');
      key.className = 'drawing-measures';
      key.innerHTML = '<span class="drawing-scale"><span></span><span></span><span></span><span></span><span></span></span>' +
        (north != null ? `<svg width="24" height="24" viewBox="0 0 34 34" role="img" aria-label="North ${north === 0 ? 'up' : Math.abs(north) + ' degrees ' + (north < 0 ? 'left' : 'right') + ' of vertical'}"><circle cx="17" cy="17" r="15" fill="none" stroke="currentColor"/><path d="M17 17 V2" transform="rotate(${north} 17 17)" stroke="currentColor" stroke-width="2.6"/></svg>` : '');
      host.append(key);
      const bar = key.firstElementChild;
      if (approx) bar.classList.add('approximate');
      return width => {
        if (!width) return;
        const inches = feet < 20;
        const span = feet * (inches ? 12 : 1);
        const limit = width - (north == null ? 24 : 72);
        const steps = [0.5,1,1.5,2,3,4,5,6,8,10,12,16,20,25,30,40,50,60,75,80,100,125,150,200,250,300,400,500];
        const options = steps.filter(n => 16*n*width/span <= limit);
        const step = options.find(n => 16*n*width/span >= Math.min(160,limit*.8)) || options.at(-1) || .5;
        bar.style.width = (1600*step/span) + '%';
        bar.setAttribute('aria-label', (approx ? 'Approximate scale in ' : 'Scale in ') + (inches ? 'inches' : 'feet'));
        bar.querySelectorAll('span').forEach((label,i) => {
          label.textContent = [1,3,6,10,16][i]*step + (inches ? '″' : '′');
        });
      };
    }
    const pool = root.querySelector('.pool-scale');
    if (pool) {
      pool.replaceChildren();
      const resize = keyFor(pool,320,0);
      new ResizeObserver(() => resize(pool.clientWidth)).observe(pool);
    }
    const cookhousePlan = root.querySelector('.project-story-frame--cookhouse-plans img');
    if (cookhousePlan) {
      const matchPlan = () => {
        const {width,height} = cookhousePlan.getBoundingClientRect();
        const span = Math.min(width,height*3300/3918);
        if (span) root.style.setProperty('--curanto-span', span+'px');
      };
      new ResizeObserver(matchPlan).observe(cookhousePlan);
      matchPlan();
    }
    const redraw = [];
    root.querySelectorAll('.project-story-frame img, .selected-image-card img').forEach(img => {
      if (img.closest('.pool-drawing, .pool-scale, .drawing-sheet')) return;
      const src = decodeURIComponent(img.getAttribute('src') || '');
      const sheet = sheets.find(([re]) => re.test(src));
      if (!sheet || !sheet[1]) return;
      const [, feet, north, mask, approx] = sheet;
      const museum = root.dataset.projectId === 'union-square-museum';
      const wrap = document.createElement('span');
      wrap.className = museum ? 'drawing-sheet' + (feet === 72 ? ' drawing-sheet--detail' : '') : 'sheet-key';
      wrap.dataset.feet = feet;
      const resize = keyFor(wrap, feet, north, approx);
      if (museum) {
        img.before(wrap);
        wrap.prepend(img);
        new ResizeObserver(([entry]) => resize(entry.contentRect.width)).observe(wrap);
        return;
      }
      const host = img.closest('.project-story-item,.selected-image-card,.project-story-frame');
      if (!host) return;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.append(wrap);
      if (/environmental[- ]section/i.test(src) && document.getElementById('wood-ground')) {
        img.style.filter = 'url("#wood-ground")';
      }
      if (mask) {
        const [x,y,r,b] = mask;
        img.style.clipPath = `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${x}% ${y}%,${r}% ${y}%,${r}% ${b}%,${x}% ${b}%,${x}% ${y}%)`;
      }
      const update = () => {
        if (!img.naturalWidth || !img.offsetWidth) return;
        const rect = img.getBoundingClientRect(), parent = host.getBoundingClientRect();
        const w = Math.min(rect.width,rect.height * img.naturalWidth / img.naturalHeight);
        const h = w * img.naturalHeight / img.naturalWidth;
        wrap.style.width = w+'px';
        wrap.style.left = (rect.left-parent.left+(rect.width-w)/2)+'px';
        wrap.style.top = (rect.top-parent.top+(rect.height+h)/2+6)+'px';
        resize(w);
      };
      const observer = new ResizeObserver(update);
      observer.observe(img);
      observer.observe(host);
      img.addEventListener('load',update);
      redraw.push(update);
    });
    if (redraw.length) window.addEventListener('resize', () => redraw.forEach(fn => fn()));
  }
  function initProjectLightbox() {
    const root = document.querySelector(".project-shell");
    if (!root) return;

    const lightbox = document.createElement("div");
    lightbox.className = "project-lightbox";
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML = `
      <div class="project-lightbox-stage" role="dialog" aria-modal="true" aria-label="Image preview">
        <figure class="project-lightbox-figure">
          <img class="project-lightbox-image" alt="">
          <figcaption class="project-lightbox-caption"></figcaption>
          <button class="project-lightbox-close" type="button" aria-label="Close image preview"></button>
        </figure>
      </div>
    `;
    document.body.appendChild(lightbox);

    const figure = lightbox.querySelector(".project-lightbox-figure");
    const image = lightbox.querySelector(".project-lightbox-image");
    const caption = lightbox.querySelector(".project-lightbox-caption");
    const closeButton = lightbox.querySelector(".project-lightbox-close");
    const animatedLayouts = [
      "project-story-frame--enfield-site-plan-sequence",
      "project-story-frame--hunters-workshop-sequence",
      "project-story-frame--hunters-native-parti",
      "project-story-frame--hunters-complete-diagram",
      "project-story-frame--deconstruct-crossfade"
    ];
    let previousFocus = null;
    let background = [];
    // A responsive preview can be replaced by its original only after it decodes.
    // A slow or failed request must leave the existing view in place.
    function enlarge(target, source) {
      const current = source.currentSrc || source.src;
      target.loading = "eager";
      target.src = current;
      const original = window.PORTFOLIO_FULL_SIZE?.[decodeURIComponent(new URL(current).pathname)];
      if (!original) return;
      const large = new Image();
      large.src = original;
      large.decode().then(() => {
        if (target.isConnected && target.src === current && lightbox.classList.contains("is-open")) {
          target.src = original;
        }
      }).catch(() => {});
    }

    function clearLightboxMedia() {
      image.removeAttribute("src");
      image.removeAttribute("alt");
      image.hidden = false;
      caption.textContent = "";
      caption.hidden = true;
      figure.querySelector(".project-lightbox-board")?.remove();
      animatedLayouts.forEach((layout) => figure.classList.remove(layout));
      figure.classList.remove("is-animated", "visible");
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      background.forEach(element => { element.inert = false; });
      background = [];
      document.body.classList.remove("project-lightbox-open");
      clearLightboxMedia();
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
      previousFocus = null;
      lightbox.setAttribute("aria-hidden", "true");
    }

    function openLightbox(sourceImage) {
      previousFocus = sourceImage;
      clearLightboxMedia();
      const frame = sourceImage.closest(".project-story-frame");
      const animatedLayout = animatedLayouts.find((layout) => frame?.classList.contains(layout));
      const poolDrawing = sourceImage.closest(".pool-drawing");
      const board = poolDrawing || frame?.querySelector(".project-story-board");
      const rawCaptionText =
        sourceImage.closest("figure")?.querySelector("figcaption")?.textContent?.trim() ||
        sourceImage.closest(".project-story-item")?.querySelector(".project-story-item-caption")?.textContent?.trim() ||
        sourceImage.alt ||
        "";
      const captionText = imagePreviewCaption(rawCaptionText);

      if ((poolDrawing || animatedLayout) && board) {
        const clone = board.cloneNode(true);
        clone.classList.add("project-lightbox-board");
        if (poolDrawing) enlarge(clone.querySelector("img"), sourceImage);
        clone.querySelectorAll(".project-lightbox-trigger").forEach((node) => {
          node.classList.remove("project-lightbox-trigger");
          node.removeAttribute("tabindex");
          node.removeAttribute("role");
          node.removeAttribute("aria-label");
        });
        image.hidden = true;
        figure.insertBefore(clone, closeButton);
        if (animatedLayout) figure.classList.add(animatedLayout, "is-animated", "visible");
      } else {
        enlarge(image, sourceImage);
        image.alt = sourceImage.alt || "";
      }

      if (captionText) {
        caption.textContent = captionText;
        caption.hidden = false;
      }

      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("project-lightbox-open");
      closeButton.focus({ preventScroll: true });
      background = Array.from(document.body.children).filter(element =>
        element instanceof HTMLElement && element !== lightbox && !element.inert &&
        !element.matches("script, style, link"));
      background.forEach(element => { element.inert = true; });
    }

    function lightboxImageFromTarget(target) {
      const element = target instanceof Element ? target : null;
      const imageTarget = element?.closest(".project-lightbox-trigger");
      if (imageTarget instanceof HTMLImageElement) return imageTarget;

      const animatedFrame = element?.closest(animatedLayouts.map((layout) => `.${layout}`).join(", "));
      const frameImage = animatedFrame?.querySelector(".project-lightbox-trigger");
      return frameImage instanceof HTMLImageElement ? frameImage : null;
    }

    root.addEventListener("click", (event) => {
      const target = lightboxImageFromTarget(event.target);
      if (!target) return;
      openLightbox(target);
    });

    root.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = lightboxImageFromTarget(event.target);
      if (!target) return;
      event.preventDefault();
      openLightbox(target);
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target === lightbox.querySelector(".project-lightbox-stage")) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      // Close is the only interactive element in this dialog.
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus({ preventScroll: true });
      }
    });
  }

  function revealOnScroll() {
    const reveals = Array.from(document.querySelectorAll(".reveal"));
    if (!reveals.length) return;
    if (reduceMotion) {
      reveals.forEach((node) => node.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    reveals.forEach((node) => observer.observe(node));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function createScatterSlots(count) {
    const isNarrow = window.matchMedia("(max-width: 700px)").matches;
    const columns = isNarrow ? 2 : Math.min(4, Math.max(3, Math.ceil(Math.sqrt(count * 1.35))));
    const rows = Math.ceil(count / columns);
    const slots = [];

    for (let index = 0; index < count; index += 1) {
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x = ((column + 0.5) / columns) * 100 + randomBetween(isNarrow ? -7 : -9, isNarrow ? 7 : 9);
      const y = ((row + 0.5) / rows) * 100 + randomBetween(-8, 8);
      slots.push({
        x: clamp(x, isNarrow ? 18 : 9, isNarrow ? 82 : 91),
        y: clamp(y, 12, 88)
      });
    }

    return shuffle(slots);
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function randomBetween(min, max) {
    return Math.round((min + Math.random() * (max - min)) * 100) / 100;
  }

  function lerp(start, end, progress) {
    return start + (end - start) * progress;
  }

  function easeOutCubic(progress) {
    return 1 - Math.pow(1 - progress, 3);
  }

  function easeInOutCubic(progress) {
    return progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  }

  function easeInCubic(progress) {
    return progress * progress * progress;
  }

  function seededNoise(x, y) {
    const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return value - Math.floor(value);
  }

  function sampleAlpha(imageData, width, height, x, y) {
    const sampleX = clamp(Math.round(x), 0, width - 1);
    const sampleY = clamp(Math.round(y), 0, height - 1);
    return imageData[(sampleY * width + sampleX) * 4 + 3] / 255;
  }

  function getInteriorDensity(imageData, width, height, x, y, step) {
    const offsets = [
      [0, 0],
      [-step, 0],
      [step, 0],
      [0, -step],
      [0, step],
      [-step * 0.7, -step * 0.7],
      [step * 0.7, -step * 0.7],
      [-step * 0.7, step * 0.7],
      [step * 0.7, step * 0.7]
    ];
    const density =
      offsets.reduce((sum, offset) => sum + sampleAlpha(imageData, width, height, x + offset[0], y + offset[1]), 0) /
      offsets.length;
    return clamp(density, 0, 1);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function initImageSkeletons() {
    const prepareImage = (image, sourceChanged = false) => {
      if (!(image instanceof HTMLImageElement)) return;
      image.setAttribute("data-image-skeleton", "");
      if (sourceChanged) image.classList.remove("is-loaded");
      const markLoaded = () => image.classList.add("is-loaded");
      if (image.complete && image.naturalWidth > 0) {
        markLoaded();
        return;
      }
      image.addEventListener("load", markLoaded, { once: true });
      image.addEventListener("error", markLoaded, { once: true });
    };

    document.querySelectorAll("img").forEach((image) => prepareImage(image));

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "attributes") {
          prepareImage(record.target, true);
          return;
        }
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("img")) prepareImage(node);
          node.querySelectorAll("img").forEach((image) => prepareImage(image));
        });
      });
    });

    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["src", "srcset"]
    });
  }

  initCustomCursor();
  initMobileMenu();
  initContactSocialLinks();
  initSelectedPage();
  renderHero();
  initMinimalLandingCarousel();
  initHomeLogoIntro();
  renderWordMarquee();
  renderHalftoneTitle();
  renderPlanField();
  renderCompactIndex();
  renderCatalogue();
  renderProjectDetail();

  // The original 7800px section uses 46px capitals on 72px baselines.
  const poolSection = document.querySelector(".project-story-frame--wood-pool-section-large img");
  if (poolSection) {
    const sectionMetrics = new ResizeObserver(([{ contentRect }]) => {
      const width = Math.min(contentRect.width, contentRect.height * 7800 / 3600);
      if (!width) return;
      const root = document.documentElement.style;
      root.setProperty("--pool-type", (width * 46 / (7800 * 0.69)) + "px");
      root.setProperty("--pool-leading", (width * 72 / 7800) + "px");
    });
    sectionMetrics.observe(poolSection);
  }

  // SVG coordinates scale with the drawing. Keep the labels at body size
  // while respecting the width of the smallest museum section.
  const sections = document.querySelectorAll(".union-parti svg");
  if (sections.length) {
    const labelSize = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        if (!contentRect.width) continue;
        const size = 14 * target.viewBox.baseVal.width / contentRect.width;
        target.style.setProperty("--section-label-size", Math.min(36, size) + "px");
      }
    });
    sections.forEach(section => labelSize.observe(section));
  }
  initImageSkeletons();
  document.querySelectorAll(".union-plans > label").forEach(label => {
    label.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse" && label.control) label.control.checked = true;
    });
  });
  initArchiveViews();
  initDrawingScales();
  initProjectLightbox();
  initHuntersPointAnimation();
  ensureProjectNavigation();
  initProjectNavigationLabels();
  revealOnScroll();
})();
