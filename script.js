const academicSlideRange = (first, last) => Array.from(
  {length: last - first + 1},
  (_, index) => `academic-ppt-slide-${String(first + index).padStart(2, "0")}.jpg`
);
const academicSlides = (...slideNumbers) => slideNumbers.map(
  slideNumber => `academic-ppt-slide-${String(slideNumber).padStart(2, "0")}.jpg`
);
const originalSlideLabels = (first, last) => Array.from(
  {length: last - first + 1},
  (_, index) => `Original presentation · Slide ${first + index}`
);

const projects = [
  {
    id: "pro-ayalon",
    category: "professional",
    title: "Ayalon Park",
    subtitle: "Mixed-Use Senior-Living Development",
    year: "2023—2025",
    location: "Israel",
    scale: "Approx. 450 residential units",
    studio: "Auerbach Halevy Architects",
    description: "Ayalon Park is an urban mixed-use senior-living development organized around a central piazza framed by shops, cafés, and community services. Approximately 450 residences range from a compact micro-unit tower conceived as a “Bird’s Nest” to larger apartments supporting varied stages of senior living. A fitness center, sports complex, swimming pool, recovery hotel, and nursing-care department reinforce the project as an integrated part of the surrounding neighborhood rather than an isolated residential enclave. The development is conceived as the practice’s most urban, integrated, and ambitious senior-living project to date.",
    contribution: "Work included construction documentation and detailed drawings; multidisciplinary consultant coordination; integration of architectural and consultant packages; site visits and construction-phase coordination; façade design and development; and communication with municipal authorities and regulatory bodies.",
    tags: ["Senior Living", "Mixed Use", "Façade Design", "Construction Documents"],
    images: ["pro-ayalon-01.jpg", "pro-ayalon-02.jpg", "pro-ayalon-03.jpg", "pro-ayalon-04.jpg", "pro-ayalon-05.jpg", "pro-ayalon-06.jpg", "pro-ayalon-07.jpg", "pro-ayalon-08.jpg", "pro-ayalon-09.jpg", "pro-ayalon-10.jpg", "pro-ayalon-11.jpg", "pro-ayalon-12.jpg", "pro-ayalon-13.jpg", "pro-ayalon-14.jpg", "pro-ayalon-15.jpg", "pro-ayalon-16.jpg", "pro-ayalon-17.jpg", "pro-ayalon-18.jpg", "pro-ayalon-19.jpg"],
    imageLabels: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17"]
  },
  {
    id: "pro-kiryat",
    category: "professional",
    title: "Givat Alonim",
    subtitle: "Residential Building · Kiryat Ata",
    year: "2020—2022",
    location: "Kiryat Ata, Israel",
    scale: "5,547 sq m · 36 units",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "A ten-story residential building with partially covered parking and integrated site development, developed from concept and municipal review through detailed documentation.",
    contribution: "Work included concept design, permit documentation, coordination with Kiryat Ata Municipality, detailed design, apartment sales and marketing plans, schedules, consultant coordination, site logistics, and building-control approval.",
    tags: ["Residential", "Permitting", "Detailed Design", "BIM Coordination"],
    images: ["pro-kiryat-01.jpg", "pro-kiryat-07.jpg", "pro-kiryat-08.jpg", "pro-kiryat-09.jpg", "pro-kiryat-10.jpg"],
    imageLabels: ["Ground floor and site development plan", "Building section A–A", "Building section B–B", "Daytime architectural visualization", "Evening architectural visualization"]
  },
  {
    id: "pro-rosmarine",
    category: "professional",
    title: "Rosmarine School",
    subtitle: "48-Classroom Secondary School",
    year: "2020—2022",
    location: "Petah Tikva, Israel",
    scale: "9,242 sq m · 2.7-acre site",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "A secondary-school campus combining 48 classrooms with an auditorium, library, laboratories, sports courts, and landscape development.",
    contribution: "Work focused on detailed design, drawing and consultant coordination, municipal approvals, construction-phase coordination, phased construction administration, and site visits.",
    tags: ["Education", "Construction Phase", "Coordination", "Public Architecture"],
    images: ["pro-rosmarine-slide-26.jpg", "pro-rosmarine-slide-27.jpg", "pro-rosmarine-slide-28.jpg", "pro-rosmarine-slide-29.jpg"],
    imageLabels: ["Sections and elevations", "Project plans", "Sections and elevations", "Construction progress"]
  },
  {
    id: "pro-maagan",
    category: "professional",
    title: "Ma’agan Michael School",
    subtitle: "Special-Education Campus",
    year: "2020—2022",
    location: "Ma’agan Michael, Israel",
    scale: "4,570 sq m · 16 classrooms",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "A purpose-designed educational environment comprising sixteen special-education classrooms organized around daylit circulation and shared learning spaces.",
    contribution: "Work included concept development, permit packages, foundation-permit approval, building-permit coordination, and detailed design documentation.",
    tags: ["Special Education", "Concept Design", "Permitting", "Detailed Design"],
    images: ["pro-maagan-01.jpg", "pro-maagan-02.jpg", "pro-maagan-06.jpg", "pro-maagan-07.jpg", "pro-maagan-11.jpg", "pro-maagan-12.jpg", "pro-maagan-13.jpg", "pro-maagan-14.jpg"],
    imageLabels: ["Ground-floor and site plan", "Level 1 plan", "Section C–C", "Section D–D", "West elevation", "Campus aerial visualization", "Exterior architectural visualization", "Daylit circulation and learning-space visualization"]
  },
  {
    id: "pro-or-akiva",
    category: "professional",
    title: "Or Akiva Early Learning Center",
    subtitle: "Kindergartens + Daycare",
    year: "2020—2022",
    location: "Or Akiva, Israel",
    scale: "817 sq m",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "Three kindergarten classrooms occupy the ground floor, with a daycare center above. A clear two-level organization gives each age group direct access to protected outdoor space.",
    contribution: "Work included sketches and concept design, municipal coordination, permit and design-review packages, detailed design, schedules, tender drawings, and drawing coordination.",
    tags: ["Early Education", "Tender", "Municipal Review", "Documentation"],
    images: ["pro-or-akiva-01.jpg", "pro-or-akiva-02.jpg", "pro-or-akiva-03.jpg"],
    imageLabels: ["Site plan and floor-plan organization", "Building sections and elevations", "Exterior architectural visualization"]
  },
  {
    id: "pro-ahva",
    category: "professional",
    title: "Ahva Daycare Center",
    subtitle: "Early-Childhood Education Facility",
    year: "2020—2021",
    location: "Haifa, Israel",
    scale: "465 sq m",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "A 465 sq m daycare center organized on a constrained, tapering urban site in Haifa, with three classroom suites, service spaces, and protected outdoor play areas.",
    contribution: "The available project record includes coordinated architectural documentation for the site layout, ground-floor plan, roof plan, building sections, elevations, schedules, and service-space details.",
    detailTitle: "Project documentation",
    tags: ["Early Education", "Site Planning", "Architectural Documentation", "Construction Drawings"],
    images: ["pro-ahva-01.jpg", "pro-ahva-04.jpg", "pro-ahva-05.jpg"],
    imageLabels: ["Ground-floor plan and site development", "Building sections and elevations", "Service-space plan and schedules"]
  },
  {
    id: "pro-rabin",
    category: "professional",
    title: "Rabin School Extension",
    subtitle: "Classrooms · Library · Makerspace",
    year: "2020—2022",
    location: "Nesher, Israel",
    scale: "1,425 sq m · 6 classrooms",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "An extension to an existing school adds six classrooms, a library, and a makerspace while negotiating the established circulation and level changes of the campus.",
    contribution: "Work included permit and tender packages, detailed design, schedules, consultant drawing coordination, and construction-drawing management.",
    tags: ["Education", "Adaptive Extension", "Tender", "Construction Documents"],
    images: ["pro-rabin-01.jpg", "pro-rabin-02.jpg"],
    imageLabels: ["Existing school and proposed extension plan", "Plans, elevations, and technical coordination drawings"]
  },
  {
    id: "pro-sports",
    category: "professional",
    title: "Rabin School Sports Hall",
    subtitle: "School Athletics Facility",
    year: "2020—2022",
    location: "Nesher, Israel",
    scale: "1,390 sq m",
    studio: "Ammar-Curiel Architects Ltd.",
    description: "A new sports hall is integrated into the topography and circulation network of the existing Rabin School campus.",
    contribution: "Work included building-permit and tender packages, permit approval, detailed design, schedules, and coordination of plans and building sections.",
    tags: ["Sports", "Education", "Permitting", "Technical Documentation"],
    images: ["pro-sports-01.jpg", "pro-sports-02.jpg", "pro-sports-03.jpg", "pro-sports-04.jpg"],
    imageLabels: ["Sports-hall floor plans", "Building elevations and longitudinal section", "Longitudinal sections and topographic integration", "Campus massing and circulation model"]
  },
  {
    id: "academic-reliving",
    category: "academic",
    title: "Re-Living Haifa",
    subtitle: "Final B.Arch Project",
    year: "2018—2019",
    location: "Haifa, Israel",
    scale: "Urban + Civic Intervention",
    studio: "Tel Aviv University · Prof. Arch. Ayala Ronel",
    description: "A civic and cultural platform that reactivates abandoned structures and their in-between spaces, proposing architecture as an instrument for coexistence, public expression, and community empowerment.",
    contribution: "The project links sites in Halisa and Bat Galim through a lightweight connective system. Adaptive envelopes, flexible event platforms, community programs, and landscape repair transform obsolete infrastructure into shared public space.",
    distinction: "Yitzhak Yashar Award · Final Project Nominee",
    tags: ["Graduation Project", "Adaptive Reuse", "Civic Space", "Urban Strategy"],
    images: ["academic-reliving-video.mp4", ...academicSlides(13, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12)],
    imageLabels: originalSlideLabels(2, 13)
  },
  {
    id: "academic-in-between",
    category: "academic",
    title: "In Between",
    subtitle: "Mixed-Use Urban Studio",
    year: "2018",
    location: "South Jaffa, Israel",
    scale: "Mixed-Use Urban Node",
    studio: "Tel Aviv University · Arch. Rami Gil + Arch. Leonardo Klayman",
    description: "A mixed-use civic node at Ben-Zvi Station that links Jerusalem Boulevard to the sea through a continuous public route and a sequence of active courtyards.",
    contribution: "Housing, offices, learning spaces, retail, galleries, auditoriums, and a school of the arts frame a green urban spine. Deep façades and courtyards mediate climate while extending public life through the site.",
    tags: ["Mixed Use", "Urban Design", "Public Realm", "Passive Design"],
    images: academicSlides(43, 39, 40, 41, 42, 44),
    imageLabels: originalSlideLabels(39, 44)
  },
  {
    id: "academic-hybrid",
    category: "academic",
    title: "The Hybrid Zone",
    subtitle: "Environmental Master Studio",
    year: "2018",
    location: "Lampedusa, Italy",
    scale: "Landscape + Settlement Retrofit",
    studio: "Technical University of Munich · Prof. Thomas Auer + Prof. Michael Hensel",
    description: "A climate-responsive framework reconnecting suburban settlement with the Mediterranean landscape through shade, vegetation, shared programs, and lightweight retrofit systems.",
    contribution: "Canopies, photovoltaic arrays, productive landscapes, play areas, and coastal public space improve thermal performance while supporting everyday community life and local ecological systems.",
    academicContext: "International Exchange Studio · Technical University of Munich",
    tags: ["Climate Design", "Landscape", "Retrofit", "Environmental Analysis"],
    images: academicSlideRange(26, 32),
    imageLabels: originalSlideLabels(26, 32)
  },
  {
    id: "academic-we-live",
    category: "academic",
    title: "We Live We Work",
    subtitle: "Cooperative Housing Studio",
    year: "2017",
    location: "Tel Aviv, Israel",
    scale: "Collective Housing",
    studio: "Tel Aviv University · Arch. Dafna Matok + Arch. Leonardo Klayman",
    description: "A cooperative housing model that integrates domestic life and work within one residential framework, balancing private dwelling with shared production and encounter.",
    contribution: "Varied unit types connect to semi-public thresholds, workspaces, terraces, and a continuous circulation system that creates visual contact without compromising residential autonomy.",
    tags: ["Housing", "Collective Space", "Flexible Typologies", "Envelope Study"],
    images: academicSlides(16, 15, 17, 18, 19),
    imageLabels: originalSlideLabels(15, 19)
  },
  {
    id: "academic-crossing",
    category: "academic",
    title: "Crossing Boundaries",
    subtitle: "Urban Studio",
    year: "2017",
    location: "Tel Aviv–Jaffa, Israel",
    scale: "Urban Seam Strategy",
    studio: "Tel Aviv University · Arch. Sherry Klaus",
    description: "An urban strategy that transforms the historic seam between Tel Aviv and Jaffa from a fixed boundary into an inhabited zone of movement, program, and exchange.",
    contribution: "New pedestrian routes, mixed-use volumes, civic anchors, and public courtyards reinforce existing neighborhoods while bridging Jabotinsky Road and Railway Street.",
    distinction: "PechaKucha Competition · Shahar Ziv Prize Nominee",
    tags: ["Urbanism", "Connectivity", "Mixed Use", "Public Space"],
    images: academicSlides(22, 21, 23, 24, 25),
    imageLabels: originalSlideLabels(21, 25)
  },
  {
    id: "academic-adaptive",
    category: "academic",
    title: "Adaptive Building Concepts",
    subtitle: "Responsive Envelope Studio",
    year: "2018",
    location: "Mongolia",
    scale: "Temporary Writer’s Retreat",
    studio: "Technical University of Munich",
    description: "A temporary retreat whose layered timber envelope opens and closes like a flower in response to extreme seasonal variation, sunlight, wind, privacy, and ventilation.",
    contribution: "Concentric inhabited screens combine climate control, circulation, furniture, and structure. The system moves between compact winter protection and open summer occupation.",
    academicContext: "International Exchange Studio · Technical University of Munich",
    tags: ["Adaptive Envelope", "Timber", "Passive Ventilation", "Seasonal Design"],
    images: academicSlideRange(33, 37),
    imageLabels: originalSlideLabels(33, 37)
  },
  {
    id: "academic-we-sync",
    category: "academic",
    title: "We Sync",
    subtitle: "Interior Design Studio",
    year: "2018",
    location: "Tel Aviv, Israel",
    scale: "Shared Learning Environment",
    studio: "Tel Aviv University · Arch. Esther Carmon",
    description: "A collaborative interior for architecture and civil-engineering students that uses visual connection and varied thresholds to support integrated professional learning.",
    contribution: "Formal project rooms alternate with informal meeting niches, quiet study alcoves, open planning areas, and storage to support multiple modes of individual and collective work.",
    tags: ["Interior Architecture", "Learning", "Workplace", "Collaboration"],
    images: ["academic-we-sync-02.jpg", "academic-we-sync-01.jpg"],
    imageLabels: ["Interior plan and sectional organization", "Spatial model and learning-environment studies"]
  }
];

projects.forEach(project => {
  project.imageLabels = project.images.map((_, index) => String(index + 1).padStart(2, "0"));
});

const imagePath = name => `assets/images/${name}`;
const workSection = document.querySelector("#work");
const professionalGrid = document.querySelector("[data-professional-grid]");
const academicGrid = document.querySelector("[data-academic-grid]");
const modal = document.querySelector("[data-project-modal]");
const lightbox = document.querySelector("[data-lightbox]");
let currentProject = null;
let currentImageIndex = 0;
const isVideoAsset = asset => /\.(mp4|webm|ogg)$/i.test(asset);
const mediaMarkup = (asset, alt) => isVideoAsset(asset)
  ? `<video src="${imagePath(asset)}" autoplay muted loop playsinline preload="auto" aria-label="${alt}"></video>`
  : `<img src="${imagePath(asset)}" alt="${alt}" loading="lazy">`;

function cardTemplate(project, index) {
  const groupLabel = project.category === "professional" ? "Office project" : "Bachelor project";
  const projectNote = project.distinction || project.academicContext;
  return `
    <button class="project-card reveal" type="button" data-project="${project.id}" data-category="${project.category}" aria-label="Open ${project.title} project">
      <span class="project-card-media">
        ${mediaMarkup(project.images[0], `${project.title} — ${project.subtitle}`)}
      </span>
      <span class="project-card-info">
        <span class="project-card-heading">
          <span class="project-card-kicker">${groupLabel} · ${project.year}</span>
          <h3>${project.title}</h3>
          <span class="project-card-subtitle">${project.subtitle}</span>
        </span>
        <span class="project-card-summary">${project.description}</span>
        ${projectNote ? `<span class="project-card-note">${projectNote}</span>` : ""}
        <span class="project-card-footer"><span>${project.location}</span><strong>View project →</strong></span>
        <span class="project-card-index">${String(index + 1).padStart(2, "0")}</span>
      </span>
    </button>`;
}

const professionalProjects = projects.filter(project => project.category === "professional");
const academicProjects = projects.filter(project => project.category === "academic");
professionalGrid.innerHTML = professionalProjects.map(cardTemplate).join("");
academicGrid.innerHTML = academicProjects.map(cardTemplate).join("");

function openProject(project) {
  currentProject = project;
  currentImageIndex = 0;
  modal.querySelector("[data-modal-category]").textContent = project.category === "professional" ? "Professional work" : "Academic work";
  modal.querySelector("[data-modal-title]").textContent = project.title;
  modal.querySelector("[data-modal-description]").textContent = project.description;
  modal.querySelector("[data-modal-meta]").innerHTML = `
    <div><dt>Year</dt><dd>${project.year}</dd></div>
    <div><dt>Location</dt><dd>${project.location}</dd></div>
    <div><dt>Scale</dt><dd>${project.scale}</dd></div>
    <div><dt>Studio / Practice</dt><dd>${project.studio}</dd></div>`;
  modal.querySelector("[data-modal-tags]").innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join("");
  const detailTitle = project.detailTitle || (project.category === "professional" ? "My contribution" : "Design strategy");
  const projectNotes = [
    project.distinction ? `<div class="modal-project-note"><strong>Recognition</strong><span>${project.distinction}</span></div>` : "",
    project.academicContext ? `<div class="modal-project-note"><strong>Academic context</strong><span>${project.academicContext}</span></div>` : ""
  ].join("");
  modal.querySelector("[data-modal-detail]").innerHTML = `<h3>${detailTitle}</h3><div class="modal-detail-content"><p>${project.contribution}</p>${projectNotes ? `<div class="modal-project-notes">${projectNotes}</div>` : ""}</div>`;
  modal.querySelector("[data-gallery-thumbs]").innerHTML = project.images.map((image, index) => `
    <button type="button" data-thumb="${index}" class="${index === 0 ? "is-active" : ""}" aria-label="View ${project.title} image ${project.imageLabels[index]}">
      ${mediaMarkup(image, `${project.title} — image ${project.imageLabels[index]}`)}
      <span>${project.imageLabels[index]}</span>
    </button>`).join("");
  setModalImage(0);
  modal.showModal();
  document.body.classList.add("modal-open");
  modal.scrollTop = 0;
}

function setModalImage(index) {
  currentImageIndex = index;
  const current = modal.querySelector("[data-modal-image], [data-modal-video]");
  const asset = currentProject.images[index];
  const alt = `${currentProject.title} — image ${currentProject.imageLabels[index]}`;
  if (isVideoAsset(asset)) {
    const video = document.createElement("video"); video.dataset.modalVideo = ""; video.src = imagePath(asset); video.autoplay = true; video.muted = true; video.loop = true; video.playsInline = true; video.controls = true; video.setAttribute("aria-label", alt); current.replaceWith(video);
  } else {
    const image = current && current.matches("[data-modal-image]") ? current : document.createElement("img"); image.dataset.modalImage = ""; image.src = imagePath(asset); image.alt = alt; current.replaceWith(image);
  }
  modal.querySelector("[data-gallery-caption]").textContent = `${currentProject.imageLabels[index]} / ${String(currentProject.images.length).padStart(2, "0")}`;
  modal.querySelectorAll("[data-thumb]").forEach(button => button.classList.toggle("is-active", Number(button.dataset.thumb) === index));
}

function closeProject() {
  modal.close();
  document.body.classList.remove("modal-open");
}

workSection.addEventListener("click", event => {
  const card = event.target.closest("[data-project]");
  if (!card) return;
  openProject(projects.find(project => project.id === card.dataset.project));
});
modal.querySelector("[data-modal-close]").addEventListener("click", closeProject);
modal.addEventListener("click", event => { if (event.target === modal) closeProject(); });
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal.querySelector("[data-gallery-thumbs]").addEventListener("click", event => {
  const thumb = event.target.closest("[data-thumb]");
  if (thumb) setModalImage(Number(thumb.dataset.thumb));
});

function openLightbox() {
  const image = lightbox.querySelector("[data-lightbox-image]");
  image.src = imagePath(currentProject.images[currentImageIndex]);
  image.alt = `${currentProject.title} — image ${currentProject.imageLabels[currentImageIndex]}`;
  lightbox.querySelector("[data-lightbox-caption]").textContent = `${currentProject.title} · ${currentProject.imageLabels[currentImageIndex]} / ${String(currentProject.images.length).padStart(2, "0")}`;
  lightbox.showModal();
}
function updateLightbox(direction) {
  currentImageIndex = (currentImageIndex + direction + currentProject.images.length) % currentProject.images.length;
  setModalImage(currentImageIndex);
  const image = lightbox.querySelector("[data-lightbox-image]");
  image.src = imagePath(currentProject.images[currentImageIndex]);
  image.alt = `${currentProject.title} — image ${currentProject.imageLabels[currentImageIndex]}`;
  lightbox.querySelector("[data-lightbox-caption]").textContent = `${currentProject.title} · ${currentProject.imageLabels[currentImageIndex]} / ${String(currentProject.images.length).padStart(2, "0")}`;
}
modal.querySelector("[data-gallery-main]").addEventListener("click", openLightbox);
lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
lightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => updateLightbox(-1));
lightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => updateLightbox(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
function closeMenu() {
  nav.classList.remove("is-open");
  header.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
}
menuButton.addEventListener("click", () => {
  const open = !nav.classList.contains("is-open");
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", event => { if (event.target.matches("a")) closeMenu(); });
window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 32), {passive: true});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: .09, rootMargin: "0px 0px -5%"});
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

document.addEventListener("keydown", event => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") updateLightbox(-1);
  if (event.key === "ArrowRight") updateLightbox(1);
});
document.querySelector("[data-year]").textContent = new Date().getFullYear();
