// The catalogue, detail arrows, and static build share this order.
window.portfolioWorkList = function (items, archive = false) {
  const list = items.filter(item => !item.siteHidden && Boolean(item.workArchiveOnly) === archive);
  if (archive) return list;
  return list.sort((a, b) => Number(a.id === "ncsu-cates-west") - Number(b.id === "ncsu-cates-west"));
};
window.criticProfiles = {
  "Marta H. Wisniewska": "https://aap.cornell.edu/people/marta-h-wisniewska/",
  "Tom Carruthers": "https://www.dreamthecombine.com/info#:~:text=Tom%20Carruthers%2C%20FAAR",
  "Hanna Tulis": "https://aap.cornell.edu/people/hanna-tulis/",
  "Ethan Chan": "https://aap.cornell.edu/wp-content/uploads/2025/05/Ethan_Chan_Resume.pdf",
  "Andrew Lucia": "https://aap.cornell.edu/people/andrew-lucia/",
  "Mark Cruvellier": "https://aap.cornell.edu/people/mark-r-cruvellier/",
  "Eduardo Terán": "https://labs.aap.cornell.edu/ccl/team/eduardo-teran",
  "Michael Jefferson": "https://aap.cornell.edu/people/michael-jefferson/"
};
window.criticProfileLinks = function(project, value, escapeHtml) {
  const affiliation = project.criticAffiliation;
  const links = value.split(", ").map(name => {
    const url = affiliation === "PAU"
      ? "https://pau.studio/who/#:~:text=" + encodeURIComponent(name)
      : window.criticProfiles[name];
    if (!url) return escapeHtml(name);
    const title = url.endsWith(".pdf") ? ' title="Cornell AAP faculty CV (PDF)"' : "";
    return '<a class="critic-profile" href="' + escapeHtml(url) + '"' + title +
      ' target="_blank" rel="noopener noreferrer">' + escapeHtml(name) + '</a>';
  }).join(", ");
  return affiliation ? links + " (" + escapeHtml(affiliation) + ")" : links;
};

window.PORTFOLIO_PROJECTS = [
  {
    "id": "union-square-museum",
    "criticAffiliation": "PAU",
    "workCategory": "Academic",
    "title": "Museum of the City of New York",
    "year": "2026",
    "location": "Union Square, New York City",
    "affiliation": "Cornell University",
    "course": "Exhibiting the City",
    "studio": "Fall 2026, Cornell AAP NYC",
    "professors": "Vishaan Chakrabarti, Kutay Biberoğlu, Junxi Wu",
    "partners": "Nancy (Yi Jia) Liu",
    "metadataGroups": [
      [
        "Studio: Exhibiting the City",
        "Term: Fall 2026, Cornell AAP NYC",
        "Critics: Vishaan Chakrabarti, Kutay Biberoğlu, Junxi Wu"
      ],
      [
        "Museum design: Andrew Wheat",
        "Archive design: Nancy (Yi Jia) Liu"
      ]
    ],
    "type": "Academic / Civic architecture / Museum",
    "themes": [
      "museum",
      "public space",
      "transit",
      "urban infrastructure",
      "circulation"
    ],
    "summary": "An academic proposal by Andrew Wheat for a satellite of the Museum of the City of New York beneath Union Square Park.",
    "description": "A ramp follows the diagonal of Broadway beneath Union Square Park, bringing a new branch of the Museum of the City of New York to the subway entrance. On the way to the train, commuters can look into the galleries before they reach the turnstiles.",
    "tectonics": "",
    "imageBase": "assets/images/Projects/Union Square Museum/",
    "thumbnail": "museum-oblique.webp",
    "heroImage": "museum-oblique.webp",
    "overviewImage": "museum-oblique.webp",
    "overviewImageAlt": "Three-quarter view of the museum model showing the skylights, arched gallery and subway beneath Union Square Park.",
    "workImageAlt": "Three-quarter view of the museum model showing the skylights, arched gallery and subway beneath Union Square Park.",
    "workThumbnail": "assets/images/Projects/Union Square Museum/museum-oblique.webp",
    "workThumbnailAlt": "assets/images/Projects/Union Square Museum/arches.webp",
    "workListThumbnail": "assets/images/Projects/Union Square Museum/museum-oblique.webp",
    "story": [
      {
        "layout": "union-thesis",
        "statement": "The Museum of the City of New York must inject itself within the flow of the city that never sleeps."
      },
      {
        "layout": "story-text",
        "text": "For many New Yorkers, the museum opens after they start work and closes before they leave. We proposed a 24/7 institution along Broadway by staggering the hours of the Union Square museum and three neighborhood archives at the Roosevelt Building, Colonnade Row and 3181 Broadway.\n\nI designed the museum beneath Union Square, and Nancy Liu designed all three archives."
      },
      {"layout":"union-hours","src":"institution-hours.webp","caption":"Proposed daily schedule for the museum and archives along Broadway, showing visitors, staff and performers over 24 hours."},
      {
        "layout": "union-network",
        "items": [
          {
            "src": "museum-network.webp",
            "caption": "Diagram of the museum below Union Square and three archives along Broadway by Nancy Liu and Andrew Wheat.",
            "label": "One museum and three archives · Nancy Liu and Andrew Wheat"
          }
        ]
      },
      {
        "src": "union-square-context.webp",
        "caption": "Collage of the Greenmarket, a public gathering and the surrounding buildings of Union Square.",
        "layout": "union-context"
      },
      {
        "layout": "story-text",
        "text": "At Union Square, shoppers weave between Greenmarket stalls while commuters take a direct route to the subway. Where those paths cross, the park rises into a low hill and the entrance ramp slips beneath it."
      },
      {
        "layout": "union-site-models",
        "items": [
          {
            "src": "site-model-clean.webp",
            "caption": "Photographic study model of the buildings and streets enclosing Union Square."
          },
          {
            "src": "park-study.webp",
            "caption": "White site model showing the line of skylights across Union Square Park."
          }
        ]
      },
      {
        "src": "site-plan-light.webp",
        "caption": "Site plan showing Broadway crossing Union Square Park between the subway entrances and the north pavilion.",
        "layout": "drawing"
      },
      {
        "layout": "union-sketches",
        "items": [
          {
            "src": "sketch-park-hill.webp",
            "caption": "Ink perspective of the park hill rising over the arched museum entrance at Union Square."
          },
          {
            "src": "sketch-hall.webp",
            "caption": "The linear stair beneath the arched roof of the main hall."
          },
          {
            "src": "sketch-gallery.webp",
            "caption": "Perspective study along the narrow side gallery beneath a skylight."
          },
          {
            "src": "sketch-park-path.webp",
            "caption": "Ink view along the park path between trees and the sloping roof in Union Square."
          },
          {
            "src": "sketch-central-hall.webp",
            "caption": "The spiral stair beyond the city model in the central hall."
          },
          {
            "src": "sketch-theater.webp",
            "caption": "Ink perspective from the tiered theater seating toward the stage."
          }
        ]
      },
      {
        "layout": "story-text",
        "text": "The first glimpse of the city model comes from above. As the ramp turns along the edge of the hall, the skyline rises to eye level. By the time visitors reach the gallery floor, they can pick out individual blocks."
      },
      {
        "layout": "union-axon",
        "src": "circulation-axon.webp",
        "caption": "Exploded axonometric of the park roof, steel arches, ramps and museum floor. The red line follows the descent from Broadway.",
        "notes": [
          [
            "Park surface",
            "Rows of skylights follow the slope of the hill. In the gallery, the changing angle of the sun marks the passing hours."
          ],
          [
            "Steel frame",
            "Each arch spans the width of the hall. The trusses grow shallower as the two sides of the site converge."
          ],
          [
            "Museum ramps",
            "The red line traces the long route around the hall. A spiral stair connects the three levels directly."
          ]
        ]
      },
      {
        "layout": "union-plans",
        "items": [
          {
            "src": "plan-three-studio.webp",
            "label": "Level 3",
            "caption": "Entry plan with the Broadway ramp, subway access and museum check-in.",
            "note": "The Broadway ramp meets the subway entrance. Across the vestibule, the museum opens onto the upper edge of the hall."
          },
          {
            "src": "plan-two-studio.webp",
            "label": "Level 2",
            "caption": "Mezzanine plan with the long gallery and collections workroom.",
            "note": "The mezzanine brings the long gallery, the collections workroom and the lounge to the edge of the hall."
          },
          {
            "src": "plan-one-studio.webp",
            "label": "Level 1",
            "caption": "Lower plan with the main gallery, auditorium, café and collections storage.",
            "note": "At the foot of the ramp, the main gallery fills the widest part of the plan. The auditorium fits into the narrow end."
          }
        ]
      },
      {
        "layout": "story-text",
        "text": "From the park, the museum appears as a low hill crossed by skylights. The section reveals how much room that small rise makes below ground. Between the subway tunnels, the hall opens to the full height of all three levels."
      },
      {
        "src": "transverse-section-studio.webp",
        "caption": "Transverse section through the park, central hall and subway tunnels.",
        "layout": "drawing"
      },
      {
        "src": "longitudinal-section-studio.webp",
        "caption": "Longitudinal section through the auditorium, central hall and north pavilion.",
        "layout": "drawing"
      },
      {
        "layout": "story-text",
        "text": "Three models test how to span the tapering hall. The middle study lifts the lower chord into an arch. As the gallery narrows, the arch flattens and the park slopes back to grade."
      },
      {
        "src": "span-studies.webp",
        "caption": "Three structural study models comparing rectangular openings, an arched lower chord and a diagonal web.",
        "layout": "image"
      },
      {
        "layout": "story-text",
        "text": "At the north pavilion, a wall of glass block filters the view between the ramp and the station. Through the glass, passing commuters and trains appear as moving patches of color."
      },
      {
        "layout": "union-glass",
        "items": [
          {
            "src": "glass-block.webp",
            "caption": "Glass block collage showing pedestrians, a passenger and a subway train passing behind translucent walls.",
            "label": "Glass block study · Movement through the wall"
          }
        ]
      },
      {
        "layout": "union-detail",
        "items": [
          {
            "src": "pavilion-detail-studio.webp",
            "caption": "Wall section at the north pavilion showing the planted roof, glass block and the ramp landings."
          },
          {
            "src": "truss-detail.webp",
            "caption": "Detail of the model where the arch and gallery frame meet."
          }
        ]
      },
      {
        "layout": "story-text",
        "text": "With the roof lifted off the four-bay model, the steel arches are exposed. With the roof in place, bands of daylight fall across the model of New York, tracing the slope of the park overhead."
      },
      {
        "layout": "union-pair",
        "items": [
          {
            "src": "roof-lift.webp",
            "caption": "Lifting the planted roof from the four-bay sectional model."
          },
          {
            "src": "arches.webp",
            "caption": "The uncovered model with four steel arches spanning the main hall."
          }
        ]
      },
      {
        "src": "section-white.webp",
        "caption": "The completed transverse model with the hall between two subway tunnels.",
        "layout": "image"
      },
      {
        "layout": "story-text",
        "heading": "Companion Archives — Nancy Liu",
        "text": "Along Broadway, Nancy Liu adapted three existing buildings to give each neighborhood a place to explore its history. Residents can study local records at the Roosevelt Building, attend an evening performance at Colonnade Row or hear live jazz at 3181 Broadway beneath the 125th Street viaduct."
      },
      {
        "layout": "union-archives",
        "items": [
          {
            "src": "archive-roosevelt.webp",
            "caption": "Roosevelt Building archive study by Nancy Liu. The red line traces circulation through the archive.",
            "label": "Roosevelt Building · Archive\nNancy Liu"
          },
          {
            "src": "archive-colonnade.webp",
            "caption": "Colonnade Row archive study by Nancy Liu. The red line traces circulation through the auditorium.",
            "label": "Colonnade Row · Auditorium\nNancy Liu"
          },
          {
            "src": "archive-viaduct.webp",
            "caption": "3181 Broadway and the viaduct archive study by Nancy Liu. The red line traces circulation through the jazz bar.",
            "label": "3181 Broadway · Jazz bar\nNancy Liu"
          },
          {"src":"liu-26.webp","className":"drawing-0","label":"Roosevelt Building · Nancy Liu","caption":"Roosevelt Building, exploded axonometric by Nancy Liu."},
          {"src":"liu-32.webp","className":"drawing-0","label":"Colonnade Row · Nancy Liu","caption":"Colonnade Row, exploded axonometric by Nancy Liu."},
          {"src":"liu-36.webp","className":"drawing-0","label":"3181 Broadway · Nancy Liu","caption":"3181 Broadway, exploded axonometric by Nancy Liu."},
          {"src":"liu-27-fine.webp","className":"drawing-1","label":"Roosevelt Building · Nancy Liu","caption":"Roosevelt Building, plan by Nancy Liu."},
          {"src":"liu-33-fine.webp","className":"drawing-1","label":"Colonnade Row · Nancy Liu","caption":"Colonnade Row, plan by Nancy Liu."},
          {"src":"liu-37-fine.webp","className":"drawing-1","label":"3181 Broadway · Nancy Liu","caption":"3181 Broadway, plan by Nancy Liu."},
          {"src":"liu-28-fine.webp","className":"drawing-2","label":"Roosevelt Building · Nancy Liu","caption":"Roosevelt Building, section by Nancy Liu."},
          {"src":"liu-34-fine.webp","className":"drawing-2","label":"Colonnade Row · Nancy Liu","caption":"Colonnade Row, section by Nancy Liu."},
          {"src":"liu-38-fine.webp","className":"drawing-2","label":"3181 Broadway · Nancy Liu","caption":"3181 Broadway, section by Nancy Liu."},
          {"src":"liu-detail.webp","className":"drawing-3","label":"Archive detail · Nancy Liu","caption":"Archive detail section by Nancy Liu."},
          {"src":"liu-screen.webp","className":"drawing-3","label":"Roosevelt Building model · Nancy Liu","caption":"A landing behind the perforated screen in Nancy Liu’s Roosevelt Building model."},
          {"className":"archive-interior","src":"interior-roosevelt.webp","caption":"Daylight enters the Roosevelt Building archive above a glazed walkway. Rendering by Nancy Liu.","label":"Roosevelt Building · Rendering by Nancy Liu"},
          {"className":"archive-interior","src":"interior-colonnade.webp","caption":"Tiered seating faces the stage at Colonnade Row. Rendering by Nancy Liu.","label":"Colonnade Row · Rendering by Nancy Liu"},
          {"className":"archive-interior","src":"interior-viaduct.webp","caption":"Blue light fills the jazz bar at 3181 Broadway. Rendering by Nancy Liu.","label":"3181 Broadway · Rendering by Nancy Liu"}
        ]
      }
    ],
    "shape": "strata"
  },
  {
    "id": "legacy-square-stage",
    "workArchiveOnly": true,
    "workCategory": "Professional",
    "title": "Legacy Square Stage",
    "year": "2026",
    "course": "Professional Work, Mithun",
    "location": "Renton, Washington",
    "affiliation": "Mithun",
    "metadataGroups": [
      [
        "Professional Work, Mithun",
        "Renton, Washington",
        "Supervised by Richard Franko",
        "Worked with Chris Lim, Marna Abrams, and Samantha Sweeney",
        "Client: City of Renton",
        "Project team: Mithun, KPFF, LSTN Consultants, P2S, HLB Lighting Design, and Andersen Construction"
      ],
      [
        "Role: Diagram planning and creation; marketing materials",
        "Project: 900 sq ft civic performance stage, completed 2026"
      ]
    ],
    "type": "Professional / civic architecture / diagrams",
    "themes": ["professional work", "civic architecture", "diagrams", "public space", "mass timber"],
    "summary": "Planning and creation of diagrams and marketing materials by Andrew Wheat for Mithun's Legacy Square Stage.",
    "description": "Legacy Square Stage is a civic performance shell in downtown Renton, designed for public events and everyday use. Working with Mithun's project team, I planned and created the diagrams and marketing materials shown here to communicate its urban setting, public-space relationships, stage plan, park section, and operating modes.",
    "externalLink": {
      "label": "View the project at Mithun",
      "url": "https://mithun.com/project/legacy-square-stage/"
    },
    "imageBase": "assets/images/Projects/Legacy Square/",
    "thumbnail": "legacy-square-card.webp",
    "heroImage": "legacy-square-card.webp",
    "overviewImage": "legacy-square-card.webp",
    "story": [
      { "src": "01-site-plans-locator-key-v3.webp", "caption": "Downtown context and connected public zone plans.", "layout": "image" },
      { "src": "03-views-and-sound.webp", "caption": "Views into the stage and outward sound projection.", "layout": "image" },
      { "src": "06-stage-operating-modes.webp", "caption": "Layered screen, service zone, roll-down door, and folding stage doors.", "layout": "image" },
      { "src": "04-stage-plan.webp", "caption": "Stage plan and performance spaces.", "layout": "image" },
      { "src": "05-park-section.webp", "caption": "Section linking the stage, event lawn, futsal court, and accessible seating.", "layout": "image" }
    ],
    "images": [
      { "src": "01-site-plans-locator-key-v3.webp", "caption": "Downtown context and public zone plans" },
      { "src": "03-views-and-sound.webp", "caption": "Views and sound perspective" },
      { "src": "06-stage-operating-modes.webp", "caption": "Stage operating modes" },
      { "src": "04-stage-plan.webp", "caption": "Stage plan" },
      { "src": "05-park-section.webp", "caption": "Park section" }
    ],
    "position": { "x": 50, "y": 50, "rotation": 0 },
    "shape": "strata",
    "workThumbnail": "assets/images/Projects/Legacy Square/legacy-square-card.webp",
    "workThumbnailAlt": "assets/images/Projects/Legacy Square/legacy-square-hover.webp",
    "workListThumbnail": "assets/images/Projects/Legacy Square/legacy-square-card.webp",
    "overviewImageAlt": "Perspective diagram of Legacy Square Stage, event lawn, futsal court, and public space",
    "workImageAlt": "Perspective diagram of Legacy Square Stage and its surrounding public space"
  },
  {
    "id": "ncsu-cates-west",
    "workCategory": "Professional",
    "title": "NC State Cates West Development",
    "year": "2026",
    "course": "Professional Work, Mithun",
    "location": "Raleigh, North Carolina",
    "affiliation": "Mithun",
    "landscapeArchitect": "Andropogon",
    "metadataGroups": [
      [
        "Professional Work, Mithun",
        "Raleigh, North Carolina",
        "Supervised by Ezra Homison",
        "In collaboration with Lord Aeck Sargent",
        "Landscape Architects: Andropogon"
      ],
      [
        "Role: Physical model planning, preparation, fabrication, and photography",
        "Model: 36 × 42 in, laser-cut basswood and acrylic with battery-operated lighting"
      ]
    ],
    "type": "Professional / physical model / photography",
    "themes": [
      "professional work",
      "physical model",
      "model making",
      "laser cutting",
      "basswood",
      "acrylic",
      "photography",
      "student housing",
      "campus planning"
    ],
    "summary": "Physical model planning, preparation, fabrication, and photography by Andrew Wheat for Mithun's NC State Cates West Development.",
    "description": "Working with Mithun's project team, I translated the Cates West campus design into a presentation model that communicates the relationship between new student housing, shared campus spaces, and the surrounding landscape.",
    "externalLink": {
      "label": "Read Mithun's project announcement",
      "url": "https://mithun.com/2025/04/02/nc-state-selects-mithun-for-cates-west-development/"
    },
    "imageBase": "assets/images/Projects/NCSU Cates West Development/",
    "thumbnail": "IMG_3021.png",
    "heroImage": "IMG_3021.png",
    "overviewImage": "IMG_3021.png",
    "story": [
      {
        "src": "IMG_3021.png",
        "caption": "Elevated oblique view of the illuminated Cates West physical model.",
        "layout": "image"
      },
      {
        "layout": "ncsu-process-row",
        "text": "Terrain was modeled from AutoCAD survey files. Grasshopper scripts transferred Revit building information into Rhino, where the digital model was translated into laser-cut files. The site, buildings, landscape, and integrated lighting system were then fabricated and assembled.",
        "items": [
          {
            "src": "assets/images/optimized/ncsu-cates-west-model-process-1.webp",
            "caption": "Revit building information transferred into Rhino through Grasshopper scripts."
          },
          {
            "src": "assets/images/optimized/ncsu-cates-west-model-process-2.webp",
            "caption": "AutoCAD survey terrain and Revit building geometry prepared in Rhino for laser cutting."
          },
          {
            "src": "assets/images/optimized/ncsu-cates-west-process-1.webp",
            "caption": "Site layers laid out for cutting and assembly."
          },
          {
            "src": "assets/images/optimized/ncsu-cates-west-process-2.webp",
            "caption": "LED strips routed and soldered within the base."
          },
          {
            "src": "assets/images/optimized/ncsu-cates-west-process-3.webp",
            "caption": "Illuminated base during building and landscape assembly."
          }
        ]
      },
      {
        "layout": "story-text",
        "heading": "Photography",
        "text": "Final photographs were composed at two scales: an elevated oblique view records the overall campus organization, while a lower edge view emphasizes the residential facades, tree line, and illuminated shared spaces."
      },
      {
        "src": "IMG_2995.png",
        "caption": "Low campus-edge view of the illuminated residential facades and landscape model.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "IMG_3021.png",
        "caption": "Elevated oblique physical model view"
      },
      {
        "src": "IMG_2995.png",
        "caption": "Low campus-edge physical model view"
      }
    ],
    "position": {
      "x": 50,
      "y": 50,
      "rotation": 0
    },
    "shape": "strata",
    "workThumbnail": "assets/images/optimized/ncsu-cates-west-model-overview.webp",
    "workThumbnailAlt": "assets/images/optimized/ncsu-cates-west-campus-edge.webp",
    "workListThumbnail": "assets/images/optimized/ncsu-cates-west-model-overview.webp",
    "overviewImageAlt": "Illuminated physical model of the NC State Cates West Development viewed from above",
    "workImageAlt": "Illuminated physical model of the NC State Cates West Development photographed by Andrew Wheat"
  },
  {
    "id": "hunters-point",
    "workCategory": "Academic",
    "title": "Hunter's Point Cooperative Housing",
    "year": "2026",
    "course": "Core VI Studio, led by Sasa Zivkovic",
    "studio": "Spring 2026, Cornell University",
    "type": "Housing / production / civic",
    "professors": "Marta H. Wisniewska, Tom Carruthers",
    "partners": "Eric Liu",
    "themes": [
      "housing",
      "production",
      "circulation",
      "community"
    ],
    "summary": "A cooperative housing proposal for Hunters Point that turns a transitory corridor into a shared field of production, living, and public exchange.",
    "description": "The site is treated as an active but divided neighborhood, where residents, workers, amenities, and waterfront movement rarely converge. The proposal reworks the former rail-line logic and the current urban grid into a layered system of workshops, housing, green rooms, vendor stalls, and communal thresholds.",
    "tectonics": "A regular structural frame supports adaptable units, widened landings, shared kitchens, laundries, and craft spaces that can shift as patterns of work and occupancy change.",
    "contribution": "Housing becomes a civic instrument: not only a place to live, but a structure for encounter between production, domestic life, commerce, and public space.",
    "parti": "Former rail-line linearity and the neighborhood grid are woven into a composite field. Where they intersect, program thickens into shared nodes of production, services, gardens, and circulation.",
    "question": "How can housing create sustained overlap in a neighborhood defined by movement, commuting, and separated forms of work and life?",
    "operation": "Transform circulation from passage into social infrastructure: slow movement through plazas, landings, workshops, porch-like unit thresholds, and adaptable domestic frameworks.",
    "imageBase": "assets/images/Projects/Hunter's Point Cooperative Housing/",
    "thumbnail": "hero.png",
    "heroImage": "hero.png",
    "overviewImage": "hero.png",
    "story": [
      {
        "src": "housing-parti-background-2a4479757d.webp",
        "caption": "Housing parti strategy.",
        "layout": "hunters-native-parti"
      },
      {
        "layout": "story-text",
        "heading": "Convergence",
        "text": "Census data shows Hunter's Point is a transitory environment. It is largely high-income and young, but more importantly, living and working are spatially separated. Most people that live there commute to work in Manhattan, while many of the people working in Hunters Point live in Astoria. Because of this, the area remains active throughout the day, but there is little sustained overlap between these groups. This prompts the need for design that allows living, working, production, and play to share space."
      },
      {
        "src": "Full Diagram Reference High Res.png",
        "caption": "Site and demographic strategy.",
        "layout": "hunters-complete-diagram"
      },
      {
        "src": "Figure Ground Plan render.png",
        "caption": "Figure-ground plan.",
        "layout": "hunters-drawing-large"
      },
      {
        "src": "Front Facade Render More Saturated.png",
        "caption": "Street-facing housing view.",
        "layout": "image"
      },
      {
        "src": "Ground Floor Plan render.png",
        "caption": "Ground floor plan.",
        "layout": "hunters-drawing-large"
      },
      {
        "src": "Upper Floor Plan render.png",
        "caption": "Upper floor plan.",
        "layout": "hunters-drawing-large"
      },
      {
        "layout": "story-text",
        "heading": "Ground",
        "text": "The ground level acts as a mediator rather than a boundary. Movement slows into an eddy around the plaza, distributing workshops, vendor stalls, community services, kitchens, laundries, and gardens as rooms along a public edge."
      },
      {
        "src": "plaza-aerial-v4.webp",
        "mobileSrc": "plaza-aerial-square-v4.webp",
        "caption": "Aerial view of vendor stalls along the stepped plaza, with private gardens between the foreground buildings.",
        "layout": "hunters-plaza"
      },
      {
        "src": "Speculative Circulation model.png",
        "caption": "Circulation and workshop massing study.",
        "layout": "hunters-circulation-model"
      },
      {
        "layout": "hunters-workshop-sequence",
        "items": [
          {
            "src": "Workshop Stack 1.png",
            "caption": "Workshop stack sequence."
          },
          {
            "src": "Workshop Stack 2.png",
            "caption": "Workshop and housing stack study."
          },
          {
            "src": "Workshop Stack 3.png",
            "caption": "Workshop stack massing strategy."
          }
        ]
      },
      {
        "layout": "hunters-model-row",
        "items": [
          {
            "src": "1.png",
            "caption": "Housing model."
          },
          {
            "src": "2.png",
            "caption": "Shared circulation model."
          },
          {
            "src": "3.png",
            "caption": "Public edge model."
          }
        ]
      },
      {
        "src": "Model full shot.png",
        "caption": "Full housing model.",
        "layout": "hunters-model-feature"
      },
      {
        "layout": "story-text",
        "heading": "Section",
        "text": "The corridor becomes the primary architectural element. Split levels, widened landings, stairs, porches, and apertures turn circulation into a visible social interior rather than residual access space."
      },
      {
        "src": "section-perspective-render-borderless-1577c00c23.webp",
        "caption": "Shared circulation section perspective.",
        "layout": "hunters-drawing-large"
      },
      {
        "src": "long-site-section-render-borderless-62c323d672.webp",
        "caption": "Long site section.",
        "layout": "hunters-drawing-large"
      },
      {
        "src": "long-elevation-render-borderless-3b1015333e.webp",
        "caption": "Housing long elevation.",
        "layout": "hunters-drawing-large"
      },
      {
        "src": "Market Render.png",
        "caption": "Public market view.",
        "layout": "image"
      },
      {
        "src": "hero.png",
        "caption": "Housing exterior view.",
        "layout": "image"
      },
      {
        "src": "Corridor Render.png",
        "caption": "Shared corridor view.",
        "layout": "image"
      },
      {
        "src": "Unit Render.png",
        "caption": "Adaptable unit view.",
        "layout": "image"
      },
      {
        "src": "Laundry.png",
        "caption": "Shared laundry room view.",
        "layout": "image"
      },
      {
        "layout": "story-text",
        "heading": "Adaptability",
        "text": "Units are treated as adaptable frameworks rather than fixed containers. Partitions can be added, removed, or shifted so domestic life and small-scale craft production can adjust over time."
      },
      {
        "src": "Assembly.png",
        "caption": "Adaptable unit assembly strategy.",
        "layout": "drawing"
      },
      {
        "src": "Corridor.png",
        "caption": "Social corridor view.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "Front Facade Render More Saturated.png",
        "caption": "Street-facing housing view"
      },
      {
        "src": "Market Render.png",
        "caption": "Public market view"
      },
      {
        "src": "Unit Render.png",
        "caption": "Adaptable unit view"
      }
    ],
    "position": {
      "x": 78,
      "y": 48,
      "rotation": 4
    },
    "shape": "strata",
    "workThumbnail": "assets/images/Projects/Hunter's Point Cooperative Housing/Model full shot.png",
    "workThumbnailAlt": "assets/images/Projects/Hunter's Point Cooperative Housing/Corridor Render.png",
    "workListThumbnail": "assets/images/Projects/Hunter's Point Cooperative Housing/Model full shot.png",
    "overviewImageAlt": "Interior rendering of a shared woodworking shop and red stair within Hunter's Point Cooperative Housing",
    "workImageAlt": "Physical model of Hunter's Point Cooperative Housing with a timber frame, exterior walkways, and green stairs"
  },
  {
    "id": "wood-street-pool",
    "workCategory": "Academic",
    "title": "Wood Street Pool",
    "year": "2025",
    "course": "Core V Studio, led by Caroline O'Donnell",
    "studio": "Fall 2025, Cornell University",
    "type": "Environmental / civic",
    "professors": "Hanna Tulis, Caroline O'Donnell",
    "award": "Awarded Addison G. Crowley, B.L.Arch. '38 Prize",
    "themes": [
      "water",
      "climate",
      "performance"
    ],
    "summary": "A public pool proposal that bridges Ithaca's active and quiet recreational landscapes while testing whether a natatorium can operate as civic infrastructure and environmental instrument.",
    "description": "Wood Street Skate Park sits at the heart of central Ithaca, serving as a recreational hub for local youth and senior citizens alike. The site is surrounded by commercial zones to the west and single-family residential neighborhoods to the east, with direct adjacency to the Titus Towers senior facility. Currently, the park is bifurcated: youth congregate for skating and basketball on the western side, while seniors remain in the shaded, quieter areas to the east. Wood Street Pool proposes a place of gathering for all user groups, set between active recreation and shaded park space so swimmers, skaters, and residents can meet across levels.",
    "question": "How can the site act as a point of gathering for swimmers, skaters, and residents by bridging natural spaces across levels?",
    "imageBase": "assets/images/Projects/Wood Street Pool/",
    "thumbnail": "hero.png",
    "heroImage": "hero.png",
    "overviewImage": "hero.png",
    "story": [
      {
        "src": "site plan.jpg",
        "caption": "Site plan.",
        "layout": "wood-pool-site-plan"
      },
      {
        "layout": "wood-pool-floor-plans",
        "items": [
          { "src": "Lower Floor Plan.png", "caption": "Lower floor plan.", "label": "Level 1" },
          {
            "src": "Ground Floor Plan.jpg",
            "caption": "Ground floor plan.",
            "label": "Level 2"
          },
          {
            "src": "FP3.png",
            "caption": "Upper floor plan.",
            "label": "Level 3"
          }
        ]
      },
      {
        "src": "hero 2 newer.png",
        "caption": "Natatorium interior view.",
        "layout": "wood-pool-interior"
      },
      {
        "src": "short-section.png",
        "caption": "Natatorium building section.",
        "layout": "wood-pool-section-large"
      },
      {
        "layout": "story-text",
        "heading": "Ventilation",
        "text": "Pools require heavy ventilation, water heating, humidity control, and consistent comfort. The proposal reduces demand before adding systems: a compact mass timber envelope, shaded public roofscape, daylighting, ground-source exchange, heat recovery, planted stormwater landscapes, and on-site energy work together so the building can remain civic, open, and efficient."
      },
      {
        "src": "ENVIRONMENTAL SECTION.png",
        "caption": "Environmental systems section.",
        "layout": "wood-pool-section-wide"
      },
      {
        "layout": "wood-pool-mech-system",
        "heading": "Mechanical System",
        "src": "mech axon.png",
        "mobileSrc": "mech axon - Mobile Only.png",
        "caption": "Mechanical systems axonometric.",
        "text": "The building separates wet and dry zones to maintain moisture control and reduce duct runs. The pool hall uses a CAV system concealed in soffit recesses created by the skylight and pool depths, pushing fresh air up the glazing and returning it at the ceiling to limit condensation.\n\nDry program and locker areas use separate ERV and DOAS systems with ground-source heat exchange. Fresh air is drawn through earth ducts before reaching the mechanical units, reducing operational load by preconditioning intake air through the ground.",
        "systems": [
          {
            "color": "#243f91",
            "name": "Natatorium DOAS-1 (GSHP-tempered CAV) 5,064 CFM supply / return"
          },
          {
            "color": "#7b4ab2",
            "name": "Dry wing DOAS-2 + ERV 3,309 CFM supply / 3,029 CFM return / 425 CFM exhaust"
          },
          {
            "color": "#c9333a",
            "name": "Lockers / wet support DOAS-3 + ERV 2,118 CFM supply / 1,118 CFM return / 1,387 CFM exhaust"
          },
          {
            "color": "#1f7a3a",
            "name": "3' diameter earth duct fresh air intake system"
          },
          {
            "color": "#f04a9b",
            "name": "Ground-source heat-pump manifold system"
          },
          {
            "color": "linear-gradient(to bottom, #c9333a 0 50%, #2da9df 50% 100%)",
            "name": "Hot and cold water lines"
          }
        ]
      },
      {
        "layout": "wood-pool-detail-pair",
        "items": [
          {
            "src": "4.png",
            "caption": "Envelope detail model."
          },
          {
            "src": "detail-sheet - Mobile Optimized.png",
            "mobileSrc": "detail-sheet - Mobile Optimized.png",
            "caption": "Envelope detail section."
          }
        ]
      },
      {
        "src": "short-elevation.png",
        "caption": "Short elevation.",
        "layout": "wood-pool-elevation-large"
      },
      {
        "src": "long-elevation-cropped.png",
        "caption": "Long elevation.",
        "layout": "wood-pool-elevation-large"
      },
      {
        "layout": "wood-pool-model-row",
        "items": [
          {
            "src": "2.png",
            "caption": "Exterior model view."
          },
          {
            "src": "3.png",
            "caption": "Roof model view."
          }
        ]
      }
    ],
    "images": [
      {
        "src": "hero.png",
        "caption": "Exterior pool view"
      },
      {
        "src": "hero 2 newer.png",
        "caption": "Natatorium interior view"
      },
      {
        "src": "site plan.jpg",
        "caption": "Site plan"
      },
      {
        "src": "Ground Floor Plan.jpg",
        "caption": "Ground floor plan"
      },
      {
        "src": "detail-sheet - Mobile Optimized.png",
        "caption": "Envelope detail section"
      }
    ],
    "position": {
      "x": 18,
      "y": 43,
      "rotation": 5
    },
    "shape": "cells",
    "workThumbnail": "assets/images/Projects/Wood Street Pool/hero 2 newer.png",
    "workThumbnailAlt": "assets/images/work-heroes/wood-street-pool.webp",
    "workListThumbnail": "assets/images/Projects/Wood Street Pool/hero 2 newer.png",
    "overviewImageAlt": "Exterior rendering of Wood Street Pool beside planted terraces and a public path",
    "workImageAlt": "Interior rendering of swimmers in the mass-timber Wood Street Pool natatorium"
  },
  {
    "id": "enfield-food-pantry",
    "workCategory": "Academic",
    "title": "Enfield Food Pantry",
    "year": "2025",
    "course": "Core IV Studio, led by Hanna Tulis",
    "studio": "Spring 2025, Cornell University",
    "type": "Civic / food infrastructure",
    "professors": "Ethan Chan, Hanna Tulis",
    "partners": "Lydia Brawley, Eric Liu",
    "themes": [
      "care",
      "infrastructure",
      "commons",
      "ground"
    ],
    "summary": "The Enfield Food Pantry is organized as a rural axis between food distribution, regional landscape networks, and shared community life.",
    "description": "Set at the corner of Bostwick and Teeter Roads, the project expands the pantry from a service building into a civic threshold. It links the immediate site to trails, gardens, soil networks, watersheds, and native planting systems while preserving the efficiency required for deliveries, storage, and weekly distribution.",
    "parti": "Three structures are gathered by a gabion datum: a pantry embedded into the ground, an open community building, and a quieter pavilion held within the landscape.",
    "question": "How can food infrastructure become a public landscape without losing the precision of service, storage, and distribution?",
    "operation": "Use a field-edge axis to stage truck access, shopping, gathering, gardening, and retreat as one sequence of changing scales.",
    "tectonics": "A timber frame and large gable roof establish a familiar agrarian figure. Translucent corrugated cladding and exposed light framing make the roof feel protective rather than enclosing: a threshold that shields, filters daylight, and lets the pantry grow in phases.",
    "contribution": "The project treats food security as both infrastructure and care, joining ecological repair, public gathering, and the ordinary logistics of a rural pantry.",
    "imageBase": "assets/images/Projects/Enfield Food Pantry/",
    "thumbnail": "Work Cover Photo.png",
    "heroImage": "Work Cover Photo.png",
    "overviewImage": "Work Cover Photo.png",
    "story": [
      {
        "layout": "story-text",
        "heading": "Landscape Axis",
        "text": "The project begins from Enfield's agricultural and recreational landscapes. The pantry site is treated as an axis rather than an isolated parcel: a connection between rural roads, trails, soil systems, gardens, watersheds, and the daily logistics of food access."
      },
      {
        "src": "04-23_Site Plan_Final.png",
        "caption": "Landscape site plan.",
        "layout": "enfield-site-drawing"
      },
      {
        "src": "site photo.jpg",
        "caption": "Rural site context.",
        "layout": "enfield-current-photo"
      },
      {
        "src": "Enfield-ONLINE-scaled.jpg",
        "caption": "Existing pantry storage interior.",
        "layout": "enfield-current-photo"
      },
      {
        "layout": "story-text",
        "heading": "Phasing",
        "text": "The site develops by planting first what takes the longest to grow. Ecological repair and structural intervention begin together, allowing gardens, gathering spaces, and pantry operations to expand as the community grows into them."
      },
      {
        "layout": "enfield-site-plan-sequence",
        "items": [
          {
            "src": "site plan 1.png",
            "caption": "Initial planting and site repair strategy."
          },
          {
            "src": "site plan 2.png",
            "caption": "Pantry and garden expansion strategy."
          },
          {
            "src": "site plan 3.png",
            "caption": "Community building phasing strategy."
          },
          {
            "src": "site plan 4.png",
            "caption": "Complete landscape phasing strategy."
          }
        ]
      },
      {
        "src": "ZOOMED OUT RENDER FINAL edited tall.png",
        "caption": "Long field-edge view.",
        "layout": "enfield-rendering"
      },
      {
        "src": "05-01_Plan.png",
        "caption": "Building and landscape plan.",
        "layout": "enfield-plan-wide"
      },
      {
        "layout": "story-text",
        "heading": "Three Structures",
        "text": "A pantry building, a communal gathering structure, and a quieter pavilion are linked by gabion walls. The datum holds the practical needs of delivery and storage while giving the landscape a sequence of public, shared, and private rooms."
      },
      {
        "src": "Main Building Longitudinal Section.png",
        "caption": "Distribution hall longitudinal section.",
        "layout": "enfield-section-wide"
      },
      {
        "src": "Transverse Section.png",
        "caption": "Pantry hall transverse section.",
        "layout": "enfield-section-large"
      },
      {
        "src": "Chapel Longitudinal Section.jpg",
        "caption": "Community building longitudinal section.",
        "layout": "enfield-section-wide"
      },
      {
        "src": "pavilion section.png",
        "caption": "Landscape pavilion section.",
        "layout": "enfield-section-wide"
      },
      {
        "src": "CHAPEL SECTION PDF smaller.jpg",
        "caption": "Community room section study.",
        "layout": "enfield-section-large"
      },
      {
        "layout": "story-text",
        "heading": "Roof / Threshold",
        "text": "The roof shields without turning the pantry inward. Light timber framing, translucent corrugate, and exposed structural rhythm create a familiar agrarian language that remains open, legible, and adaptable."
      },
      {
        "src": "DETAIL SECTION png.png",
        "caption": "Roof and wall detail section.",
        "layout": "enfield-detail-large"
      },
      {
        "src": "3X6A0133 smaller.png",
        "caption": "Public hall and service edge model.",
        "layout": "enfield-model-photo"
      },
      {
        "src": "3X6A0190 SMALLER.jpg",
        "caption": "Timber hall model.",
        "layout": "enfield-model-photo"
      },
      {
        "src": "3X6A0205.png",
        "caption": "Roof framing model detail.",
        "layout": "enfield-model-photo"
      },
      {
        "src": "updated pantry interior.webp",
        "caption": "Warm interior gathering view.",
        "layout": "enfield-rendering"
      },
      {
        "src": "3X6A0280 cropped SMALLER.png",
        "caption": "Exterior threshold model.",
        "layout": "enfield-model-photo"
      },
      {
        "src": "Work Cover Photo.png",
        "caption": "Exterior threshold view.",
        "layout": "enfield-model-photo"
      }
    ],
    "images": [
      {
        "src": "3X6A0133 smaller.png",
        "caption": "Field context model"
      },
      {
        "src": "updated pantry interior.webp",
        "caption": "Warm interior gathering view"
      },
      {
        "src": "Main Building Longitudinal Section.png",
        "caption": "Distribution hall long section"
      },
      {
        "src": "Chapel Longitudinal Section.jpg",
        "caption": "Community building section"
      },
      {
        "src": "Transverse Section.png",
        "caption": "Pantry hall transverse section"
      }
    ],
    "position": {
      "x": 6,
      "y": 14,
      "rotation": -4
    },
    "shape": "bar",
    "workThumbnail": "assets/images/Projects/Enfield Food Pantry/3X6A0280 cropped SMALLER.png",
    "workThumbnailAlt": "assets/images/work-heroes/enfield-food-pantry.webp",
    "workListThumbnail": "assets/images/Projects/Enfield Food Pantry/3X6A0280 cropped SMALLER.png",
    "overviewImageAlt": "Physical model of Enfield Food Pantry seen through garden planting",
    "workImageAlt": "Close-up of the Enfield Food Pantry physical model with a corrugated roof"
  },
  {
    "id": "deconstruct-reconfigure",
    "workCategory": "Academic",
    "title": "[de]construct + [re]configure",
    "year": "2025",
    "course": "Core IV Studio, led by Hanna Tulis",
    "studio": "Spring 2025, Cornell University",
    "type": "Material / model study",
    "professors": "Ethan Chan, Hanna Tulis",
    "award": "Awarded Honorable Mention (Internal Competition)",
    "themes": [
      "assembly",
      "deconstruction",
      "configuration"
    ],
    "summary": "A produce stand designed as working architecture: mobile, affordable, hygienic, and legible as a compact assembly.",
    "description": "Designed as a piece of working architecture, the produce stand responds directly to the food pantry's reliance on folding card tables, retaining their mobility and affordability while addressing shortcomings of organization, hygiene, and display. The proposal combines a produce display with an integrated workstation, allowing food preparation and distribution to occur within a single, compact assembly.\n\nA hinged surface activates the stand during use, propping open to elevate and clearly present produce, then folding flat for storage and transport. The system remains lightweight and easily movable, preserving the operational flexibility of existing tables.\n\nRather than functioning as furniture alone, the stand operates as an infrastructural object embedded within daily routines. At the scale of the hand and body, it extends the broader project's emphasis on legibility, economy, and care, translating architectural values into the ordinary but essential rituals of food distribution.",
    "question": "How can assembly logic be leveraged to produce dignity, efficiency, and care within food distribution?",
    "imageBase": "assets/images/Projects/[de]construct + [re]configure/",
    "thumbnail": "MODEL 01 cropped.png",
    "heroImage": "MODEL 01 cropped.png",
    "overviewImage": "MODEL 01 cropped.png",
    "story": [
      {
        "src": "ANDREW WHEAT BOARD 03.jpg",
        "caption": "Produce stand presentation board.",
        "layout": "deconstruct-board-large"
      },
      {
        "src": "ANDREW WHEAT BOARD 01.jpg",
        "caption": "Assembly and use presentation board.",
        "layout": "deconstruct-board-large"
      },
      {
        "layout": "deconstruct-plan-elevation-pair",
        "items": [
          {
            "src": "plan.png",
            "caption": "Produce stand plan."
          },
          {
            "src": "side-elevation.png",
            "caption": "Side elevation."
          }
        ]
      },
      {
        "layout": "deconstruct-front-back-pair",
        "items": [
          {
            "src": "front-elevation.png",
            "caption": "Front elevation."
          },
          {
            "src": "back-elevation.png",
            "caption": "Back elevation."
          }
        ]
      },
      {
        "src": "enfield food pantry mural.jpg",
        "caption": "Food pantry mural study.",
        "layout": "deconstruct-mural"
      },
      {
        "layout": "deconstruct-crossfade",
        "items": [
          {
            "src": "DO4A0313.png",
            "caption": "Closed produce stand model."
          },
          {
            "src": "DO4A0315.png",
            "caption": "Open produce stand model."
          }
        ]
      },
      {
        "src": "MODEL 01 cropped.png",
        "caption": "Produce stand model detail.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "MODEL 01 cropped.png",
        "caption": "Produce stand model detail"
      },
      {
        "src": "ANDREW WHEAT BOARD 01.jpg",
        "caption": "Assembly presentation board"
      },
      {
        "src": "DO4A0313.png",
        "caption": "Produce stand model"
      }
    ],
    "position": {
      "x": 8,
      "y": 70,
      "rotation": 2
    },
    "shape": "archive",
    "workThumbnail": "assets/images/Projects/[de]construct + [re]configure/DO4A0315.png",
    "workThumbnailAlt": "assets/images/work-heroes/deconstruct-reconfigure.webp",
    "workListThumbnail": "assets/images/Projects/[de]construct + [re]configure/DO4A0315.png",
    "overviewImageAlt": "Hand lifting the hinged display surface of the [de]construct + [re]configure produce stand model",
    "workImageAlt": "Front view of the [de]construct + [re]configure produce stand model"
  },
  {
    "id": "borinquen-healing-center",
    "workCategory": "Academic",
    "title": "Borinquen Center",
    "year": "2024",
    "course": "Core III Studio, led by Andrea Simitch and Val Warke",
    "studio": "Fall 2024, Cornell University",
    "type": "Health / civic",
    "professors": "Andrew Lucia",
    "themes": [
      "care",
      "resilience",
      "threshold",
      "climate"
    ],
    "summary": "A healing center in Aguadilla organized as a processional landscape where movement, therapy, rest, and coastal exposure become part of care.",
    "description": "Set within the coastal landscape of Aguadilla, Puerto Rico, the project positions architecture as a framework for healing shaped through movement, access, and proximity to land and sea. Rather than concentrating program into a singular object, the design extends horizontally across the site, allowing form to follow topography and reducing physical and perceptual barriers. Movement is continuous and legible, emphasizing procession over arrival and enabling users to engage the landscape at varying speeds and capacities.",
    "tectonics": "Architecture and landscape operate as a single system. Elevated walkways, gentle slopes, and porous edges ensure universal accessibility while maintaining constant visual and sensory connection to wind, vegetation, and horizon. Shaded exterior rooms and open circulation zones support rehabilitation, rest, and communal activity, allowing the environment itself to become an active participant in healing. The project defines a center that privileges dignity, mobility, and collective presence, embedding care within the rhythms of the site rather than isolating it within enclosure.",
    "parti": "",
    "question": "",
    "operation": "",
    "imageBase": "assets/images/Projects/Borinquen Healing Center/",
    "thumbnail": "hero image.png",
    "heroImage": "hero image.png",
    "overviewImage": "hero image.png",
    "story": [
      {
        "layout": "story-text",
        "heading": "Processional landscape",
        "text": "The healing center is conceived as a processional landscape, where rehabilitation unfolds through movement along a continuous path linking outdoor spaces and sheltered interiors. Spatial transitions, light, and material rhythm support recovery by encouraging both activity and pause."
      },
      {
        "src": "bor-site.webp",
        "caption": "Borinquen site plan showing the pavilions and walking paths along the Aguadilla coast.",
        "layout": "borinquen-site"
      },
      {
        "src": "Floor Plan.png",
        "caption": "Ground floor plan.",
        "layout": "borinquen-floor-plan"
      },
      {
        "layout": "borinquen-section",
        "src": "bor-full.webp",
        "caption": "Long section through the pavilions and the path as it follows the slope."
      },
      {
        "layout": "story-text",
        "heading": "Pavilions",
        "text": "Programmatic elements are organized as discrete pavilions along a continuous circulation path, allowing therapy, rest, and social spaces to remain connected while retaining autonomy. Architecture operates through sequence and orientation rather than enclosure alone."
      },
      {
        "src": "Andrew Wheat_ajw288_03C_Exterior Render 02.jpg",
        "caption": "Coastal exterior view.",
        "layout": "image"
      },
      {
        "layout": "story-text",
        "text": "Along the exercise wing, the roof extends past the enclosed rooms. A patient can move from a sheltered stretch of walkway to an open exercise area without stepping out of the shade."
      },
      {
        "layout": "borinquen-section",
        "src": "bor-exercise.webp",
        "caption": "Exercise wing section showing the covered terrace, treatment rooms and path."
      },
      {
        "layout": "borinquen-section",
        "src": "bor-pool.webp",
        "caption": "Pool section showing the lowered basin, shaded deck and curtains."
      },
      {
        "src": "Andrew Wheat_ajw288_03C_Interior Render.jpg",
        "caption": "Therapy interior view.",
        "layout": "image"
      },
      {
        "layout": "story-text",
        "text": "The path widens again at the dining hall. Tables sit along the open edge of the roof, with the kitchen just behind them. The same curtains that screen the pool can divide a room into smaller spaces."
      },
      {
        "layout": "borinquen-section",
        "src": "bor-dining.webp",
        "caption": "Dining hall section through the shared tables and covered walkway."
      },
      {
        "layout": "borinquen-section",
        "src": "bor-kitchen.webp",
        "caption": "Kitchen section through the serving counter and shaded threshold."
      },
      {
        "src": "Andrew Wheat_ajw288_Problem 03C_Residential Curtain System Axon Drawing.png",
        "caption": "Curtain system axonometric.",
        "layout": "drawing"
      },
      {
        "src": "Andrew Wheat_ajw288_Problem 03C_Study Model Photo 01.png",
        "caption": "Study model.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "Andrew Wheat_ajw288_Problem 03C_Study Model Photo 01.png",
        "caption": "Study model"
      },
      {
        "src": "Andrew Wheat_ajw288_03C_Exterior Render 02.jpg",
        "caption": "Coastal exterior view"
      },
      {
        "src": "Andrew Wheat_ajw288_03C_Interior Render.jpg",
        "caption": "Therapy interior view"
      }
    ],
    "position": {
      "x": 34,
      "y": 68,
      "rotation": -3
    },
    "shape": "theater",
    "workThumbnail": "assets/images/work-heroes/borinquen-healing-center.webp",
    "workThumbnailAlt": "assets/images/work-heroes-alt/borinquen-healing-center.webp",
    "workListThumbnail": "assets/images/work-covers/borinquen-healing-center.webp",
    "overviewImageAlt": "White physical site model of Borinquen Center's curved processional landscape",
    "workImageAlt": "White physical site model of Borinquen Center's curved processional landscape"
  },
  {
    "id": "a-chair-is-a-toy",
    "workCategory": "Academic",
    "title": "A Chair is a Toy!",
    "year": "2024",
    "course": "Core III Studio, led by Andrea Simitch and Val Warke",
    "studio": "Fall 2024, Cornell University",
    "type": "Furniture / kinetic object",
    "professors": "Andrew Lucia, Andrea Simitch",
    "themes": [
      "play",
      "movement",
      "balance",
      "body"
    ],
    "summary": "A kinetic chair study that treats imbalance, rebound, and play as tools for understanding how an object and body negotiate form.",
    "description": "The Spring Chair for Minerva, designed by Setsuo Kitaoka in 1986, embodies playfulness and the celebration of movement through its bold materiality and inherent sense of dynamism. Limited documentation on the chair invites an intuitive, speculative approach to understanding its design.",
    "tectonics": "This exploration embraces the chair's absurdity, investigating irrational yet instinctive ways it might be occupied. Through this interaction, new forms emerge from the symbiotic relationship between chair and occupant: as one shifts, the other responds, creating a dynamic interplay that continuously adjusts to restore balance.",
    "parti": "A seat becomes a spring-loaded instrument: object, toy, and bodily register at once.",
    "question": "Can a chair teach the body to gain ownership of form through movement?",
    "operation": "Translate shifting weight, rebound, and imbalance into a lightweight assembly of arcs, springs, tension, and reflection.",
    "imageBase": "assets/images/Projects/A Chair is a Toy!/",
    "thumbnail": "main hero shot.png",
    "heroImage": "main hero shot.png",
    "overviewImage": "main hero shot.png",
    "story": [
      {
        "layout": "chair-precedent",
        "items": [
          {
            "src": "Spring Chair for Minerva by Setsuo Kitaoka 1986.jpg",
            "caption": "Spring Chair for Minerva precedent.",
            "className": "precedent"
          },
          {
            "text": "TEETERING IN PLAY,\n\nGENTLE SHIFTS RIPPLE AND GROW-\n\nLAUGHING IN BALANCE.",
            "className": "poem"
          },
          {
            "src": "Mini icon collage for poem.png",
            "caption": "Movement notation study.",
            "className": "diagram"
          }
        ]
      },
      {
        "src": "Analytic Collage restored.png",
        "caption": "Force and balance study.",
        "layout": "drawing"
      },
      {
        "layout": "chair-motion-grid",
        "caption": "Movement studies.",
        "items": [
          {
            "src": "movement iteration 1.png",
            "caption": "Movement iteration I.",
            "className": "motion-one"
          },
          {
            "src": "movement iteration 2.png",
            "caption": "Movement iteration II.",
            "className": "motion-two"
          },
          {
            "src": "movement iteration 3.png",
            "caption": "Movement iteration III.",
            "className": "motion-three"
          }
        ]
      },
      {
        "layout": "chair-white-grid",
        "caption": "Object studies.",
        "items": [
          {
            "src": "study 1.png",
            "caption": "Balance study model.",
            "className": "study-one"
          },
          {
            "src": "study 2.png",
            "caption": "Spring study model.",
            "className": "study-two"
          },
          {
            "src": "study 3.png",
            "caption": "Tilt study model.",
            "className": "study-three"
          },
          {
            "src": "study 4.png",
            "caption": "Seat study model.",
            "className": "study-four"
          }
        ]
      },
      {
        "src": "study 5.png",
        "caption": "Final kinetic chair object.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "main hero shot.png",
        "caption": "Final kinetic chair object"
      },
      {
        "src": "Analytic Collage restored.png",
        "caption": "Force and balance study"
      },
      {
        "src": "study 1.png",
        "caption": "Balance study model"
      }
    ],
    "position": {
      "x": 39,
      "y": 10,
      "rotation": 3
    },
    "shape": "courtyard",
    "workThumbnail": "assets/images/work-heroes/a-chair-is-a-toy.webp",
    "workThumbnailAlt": "assets/images/work-heroes-alt/a-chair-is-a-toy.webp",
    "workListThumbnail": "assets/images/work-covers/chair is a toy.jpg",
    "overviewImageAlt": "Kinetic chair model balancing metal rods, springs, cables, and planes",
    "workImageAlt": "Kinetic chair model balancing metal rods, springs, cables, and planes"
  },
  {
    "id": "design-district-canteen",
    "workCategory": "Academic",
    "title": "Design District Canteen",
    "year": "2024",
    "course": "Structural Systems II",
    "studio": "Fall 2024, Cornell University",
    "type": "Object / model study",
    "professors": "Mark Cruvellier",
    "partners": "Hanae Matsumoto, Roy Park",
    "themes": [
      "assembly",
      "measure",
      "use"
    ],
    "summary": "Through model-making and analysis, this study explores how structural logic can shape cultural space. The canteen shows that structure can do more than span and brace; it can organize movement, produce atmosphere, and support the social life of the city.",
    "description": "Design District Canteen by SelgasCano is a structural study of a 660-square-meter food hall on London's Greenwich Peninsula. The project examines how a lightweight system of steel, tension, and transparent membrane can become more than support, using structure to create a place of gathering, exchange, and public life.",
    "tectonics": "The canteen is organized around a central spine, with food stalls at ground level and seating above. A light metal structure and stressed ETFE membrane wrap this spine, allowing the building to act as both frame and atmosphere. Its transparency creates a continuous relationship between interior and exterior, while operable panels allow air, light, and movement to pass through the market.",
    "contribution": "Rather than hiding its construction, the building makes its assembly visible. Trusses, cables, braced frames, and pivoting panels define the character of the space, giving the food hall the looseness and energy of a street market. At night, the translucent envelope turns the canteen into a glowing object within the Design District, transforming structure into both performance and invitation.",
    "parti": "A small object is read through repeated view, scale shift, and assembly logic.",
    "question": "",
    "operation": "Document the model through front, top, and close-up views so construction and use remain legible.",
    "imageBase": "assets/images/Projects/Design District Canteen/",
    "thumbnail": "Model Front View Shot 01.png",
    "heroImage": "Model Front View Shot 01.png",
    "overviewImage": "Model Front View Shot 01.png",
    "story": [
      {
        "src": "project/design-district-canteen/drawings/canteen-grid.svg",
        "caption": "Design District Canteen, structural plan showing the nine bays from the entrance to the bend",
        "layout": "canteen-grid"
      },
      {
        "src": "Model Front View Shot 03 reduced.png",
        "caption": "Structural model front view.",
        "layout": "image"
      },
      {
        "layout": "canteen-making",
        "items": [
          {
            "src": "project/design-district-canteen/drawings/canteen-assembly.webp",
            "className": "assembly",
            "caption": "Numbered wire trusses laid out on the yellow site base before assembly"
          }
        ]
      },
      {
        "src": "project/design-district-canteen/drawings/canteen-profiles.svg",
        "caption": "Design District Canteen, transverse trusses A through I and the three end profiles",
        "layout": "canteen-profiles"
      },
      {
        "src": "Close Up Shot 02.png",
        "caption": "Steel frame assembly close-up.",
        "layout": "image"
      },
      {
        "src": "project/design-district-canteen/drawings/canteen-cut.svg",
        "caption": "Design District Canteen, transverse section through frame D, with market stalls below the seating deck",
        "layout": "canteen-cut"
      },
      {
        "src": "project/design-district-canteen/drawings/canteen-truss-d.svg",
        "caption": "Bay 05, frame D. Inward arrows show compression. Outward arrows show tension. Percentages refer to the full bay load in the gravity model.",
        "layout": "canteen-truss-d"
      },
      {
        "src": "model Top View Shot 04.png",
        "caption": "Structural model top view.",
        "layout": "drawing"
      },
      {
        "src": "Model Front View Shot 01.png",
        "caption": "Translucent food hall model.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "Model Front View Shot 01.png",
        "caption": "Translucent food hall model"
      },
      {
        "src": "Model Front View Shot 03 reduced.png",
        "caption": "Structural model front view"
      },
      {
        "src": "Close Up Shot 02.png",
        "caption": "Steel frame assembly close-up"
      },
      {
        "src": "model Top View Shot 04.png",
        "caption": "Structural model top view"
      }
    ],
    "position": {
      "x": 70,
      "y": 18,
      "rotation": -2
    },
    "shape": "grid",
    "workArchiveOnly": true,
    "workThumbnail": "assets/images/Projects/Design District Canteen/Model Front View Shot 03 reduced.png",
    "workThumbnailAlt": "assets/images/work-heroes/design-district-canteen.webp",
    "workListThumbnail": "assets/images/Projects/Design District Canteen/Model Front View Shot 03 reduced.png",
    "overviewImageAlt": "Front view of the Design District Canteen wire structural model on an orange site base",
    "workImageAlt": "Close view of Design District Canteen's arched wire structural model"
  },
  {
    "id": "curanto-cookhouse",
    "workCategory": "Academic",
    "title": "Curanto Cookhouse",
    "year": "2024",
    "course": "Core II Studio, led by Suzanne Lettieri",
    "studio": "Spring 2024, Cornell University",
    "type": "Cultural / food infrastructure",
    "professors": "Eduardo Terán, Suzanne Lettieri",
    "themes": [
      "ritual",
      "fire",
      "ground",
      "gathering"
    ],
    "summary": "A cookhouse that frames the curanto ritual through ground, fire, gabion walls, and adjustable shelter without replacing the ceremony's earthbound logic.",
    "description": "The cookhouse is a celebration of tradition, embodying curanto's cooking process, which innately acts in conversation with the site. The feast draws its essence from the earth, using an excavated pit, intricately layered to pressure cook meats, seafoods, and vegetables. Though the ceremony traditionally requires no structural intervention, urbanization has distanced communities from the land, allowing the practice to fade from daily life.",
    "tectonics": "Gabion walls embody the materiality of both curanto and the site, allowing nature to permeate and reclaim the cookhouse over time. Wooden roof panels articulate to bring in sunlight or protect from rain, depending on the needs of each space. Together, these elements create a community-driven structure that supports a disappearing tradition while preserving its conversation with earth, weather, and collective labor.",
    "contribution": "The cookhouse emerges as a bridge between past and present, giving place to the ritual without replacing the ground that defines it. Rather than simply enclosing the process, the architecture frames preparation, gathering, cooking, and eating as a shared civic ceremony.",
    "parti": "Cooking becomes a spatial and social anchor: the building frames the ritual without over-determining it.",
    "question": "How can architecture support a ceremony that traditionally requires no building?",
    "operation": "Map ingredients, movement, earth, smoke, and shelter into a loose field of walls, panels, and shared thresholds.",
    "imageBase": "assets/images/Projects/Curanto Cookhouse/",
    "thumbnail": "hero.jpg",
    "heroImage": "hero.jpg",
    "overviewImage": "hero.jpg",
    "story": [
      {
        "layout": "cookhouse-map",
        "caption": "A spatial map of the movement of ingredients determines the arrangement of spaces.",
        "items": [
          {
            "src": "curanto_5479-reg.jpg",
            "caption": "Traditional curanto preparation reference.",
            "className": "reference"
          },
          {
            "src": "abstracted program diagram.png",
            "caption": "Ingredient movement strategy.",
            "className": "diagram"
          }
        ]
      },
      {
        "layout": "cookhouse-plans",
        "items": [
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Lower Floor Plan.png",
            "caption": "Lower floor plan.",
            "className": "lower"
          },
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Upper Floor Plan.png",
            "caption": "Upper floor plan.",
            "className": "upper"
          }
        ]
      },
      {
        "layout": "cookhouse-sections",
        "items": [
          {
            "src": "project/curanto-cookhouse/drawings/curanto-section-ew.svg",
            "caption": "Section A–A′. The worktables lead to the cooking pit, where a bed of hot stones sits just below the floor.",
            "label": "Section A–A′\nThe worktables lead to the cooking pit, where a bed of hot stones sits just below the floor.",
            "className": "curanto-view"
          },
          {
            "src": "project/curanto-cookhouse/drawings/curanto-section-ns.svg",
            "caption": "Section B–B′. The floor stays level as the hillside falls away. Timber panels tilt open above the fire to let smoke escape.",
            "label": "Section B–B′\nThe floor stays level as the hillside falls away. Timber panels tilt open above the fire to let smoke escape.",
            "className": "curanto-view"
          }
        ]
      },
      {
        "layout": "cookhouse-study-pair",
        "caption": "Early model studies test roof weight, shadow, and the interval between walls.",
        "items": [
          {
            "src": "Andrew Wheat_ajw288_01B_Study Model (1).jpg",
            "caption": "Early roof and wall study model.",
            "className": "study-one"
          },
          {
            "src": "Andrew Wheat_ajw288_01B_study Model (2).jpg",
            "caption": "Early gabion wall study model.",
            "className": "study-two"
          }
        ]
      },
      {
        "layout": "cookhouse-elevations",
        "items": [
          {
            "src": "project/curanto-cookhouse/drawings/curanto-elevation-ew.svg",
            "caption": "East–west elevation. The roof runs the full width of the cookhouse. Gaps between the gabion walls frame views into the trees.",
            "label": "East–west elevation\nThe roof runs the full width of the cookhouse. Gaps between the gabion walls frame views into the trees.",
            "className": "curanto-view"
          },
          {
            "src": "project/curanto-cookhouse/drawings/curanto-elevation-ns.svg",
            "caption": "North–south elevation. At the uphill end, the roof meets the bank. Downhill, the gabions extend beneath the floor to meet the slope.",
            "label": "North–south elevation\nAt the uphill end, the roof meets the bank. Downhill, the gabions extend beneath the floor to meet the slope.",
            "className": "curanto-view"
          }
        ]
      },
      {
        "layout": "cookhouse-dark-grid",
        "caption": "Gabion walls and adjustable roof panels make the ritual legible through material, light, and smoke.",
        "items": [
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Final Model noisy.png",
            "caption": "Final model with gabion walls.",
            "className": "final-one"
          },
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Final Model (9) noisy.png",
            "caption": "Roof panel and cooking ground model.",
            "className": "final-two"
          },
          {
            "src": "IMG_1651 noisy.png",
            "caption": "Material detail model.",
            "className": "detail"
          }
        ]
      },
      {
        "layout": "cookhouse-model-pair",
        "caption": "The model holds the cookhouse between landform, enclosure, and open communal ground.",
        "items": [
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Study Model (1).jpg",
            "caption": "Landscape study model.",
            "className": "study-one"
          },
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Study Model (3).jpg",
            "caption": "Wall and roof study model.",
            "className": "study-two"
          },
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Final Model (1).jpg",
            "caption": "Communal ground model view.",
            "className": "final-one"
          },
          {
            "src": "Andrew Wheat_ajw288_Cookhouse Final Model (2).jpg",
            "caption": "Roof and gabion model view.",
            "className": "final-two"
          }
        ]
      },
      {
        "src": "Revised Cookhouse Axon.png",
        "mobileSrc": "Revised Cookhouse Axon mobile only.png",
        "caption": "Cookhouse axonometric.",
        "layout": "cookhouse-axon-large"
      },
      {
        "src": "hero 2.jpg",
        "caption": "Final model atmosphere.",
        "layout": "image"
      },
      {
        "src": "hero.jpg",
        "caption": "Roof panels hover over gabion walls, turning the cooking ground into a shared civic room.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "hero.jpg",
        "caption": "Final model with gabion walls"
      },
      {
        "src": "hero 2.jpg",
        "caption": "Final model atmosphere"
      },
      {
        "src": "abstracted program diagram.png",
        "caption": "Ingredient movement strategy"
      },
      {
        "src": "Andrew Wheat_ajw288_Cookhouse Lower Floor Plan.png",
        "caption": "Lower floor plan"
      }
    ],
    "position": {
      "x": 51,
      "y": 40,
      "rotation": -6
    },
    "shape": "frame",
    "workArchiveOnly": true,
    "workThumbnail": "assets/images/work-heroes/curanto-cookhouse.webp",
    "workThumbnailAlt": "assets/images/work-heroes-alt/curanto-cookhouse.webp",
    "workListThumbnail": "assets/images/work-covers/curanto-cookhouse.webp",
    "overviewImageAlt": "Black-and-white physical model of Curanto Cookhouse with mesh gabion walls and a slatted roof",
    "workImageAlt": "Black-and-white physical model of Curanto Cookhouse with mesh gabion walls and a slatted roof"
  },
  {
    "id": "woven-pavilion",
    "workCategory": "Academic",
    "title": "Woven Pavilion",
    "year": "2023",
    "course": "Core I Studio, led by Felix Heisel",
    "studio": "Fall 2023, Cornell University",
    "type": "Pavilion / folly",
    "professors": "Michael Jefferson",
    "themes": [
      "weaving",
      "frame",
      "texture",
      "light"
    ],
    "summary": "Woven Pavilion studies weaving as a spatial and structural system.",
    "description": "Repeated members are layered, bent, and tensioned to form a small inhabitable room where pattern becomes enclosure, light becomes material, and movement is guided through shifting apertures.",
    "tectonics": "The pavilion operates between surface and structure. Its woven elements thicken into walls, open into thresholds, and lift into canopy, producing a sequence of compression, release, shadow, and exposure. The project treats construction as an act of accumulation: line by line, strip by strip, a field becomes an interior.",
    "contribution": "Embedded into the ground, the pavilion also records the force of its own making. Cuts, terraces, and traces of extraction turn the site into part of the architectural system, extending the weave beyond the object and into the landscape around it.",
    "parti": "A woven frame becomes a small spatial instrument for light, texture, and enclosure.",
    "question": "",
    "operation": "Test cube studies, model photographs, and isometric sections as linked construction studies.",
    "imageBase": "assets/images/Projects/Woven Pavilion/",
    "thumbnail": "hero.jpg",
    "heroImage": "hero.jpg",
    "overviewImage": "hero.jpg",
    "story": [
      {
        "src": "hero 2.JPG",
        "caption": "Atmospheric model.",
        "layout": "image"
      },
      {
        "src": "20231127_Andrew Wheat_A04_Folley_01.02.jpg",
        "caption": "Plan and section plate.",
        "layout": "drawing"
      },
      {
        "src": "20231127_Andrew Wheat_A04_Folley_01.03.jpg",
        "caption": "Elevation and enclosure plate.",
        "layout": "drawing"
      },
      {
        "src": "20231127_Andrew Wheat_A04_Folley_01.04.jpg",
        "caption": "Construction sequence strategy.",
        "layout": "drawing"
      },
      {
        "src": "iso_section_clean_scan.jpg",
        "caption": "Isometric section.",
        "layout": "woven-iso-large"
      },
      {
        "src": "20231127_Andrew Wheat_A04_StudyModel_01.jpg",
        "caption": "Study model.",
        "layout": "image"
      },
      {
        "src": "ajw288_ANDREW WHEAT_A04_08.jpg",
        "caption": "Presentation plate.",
        "layout": "drawing"
      },
      {
        "src": "cube 1.JPG",
        "caption": "Cube weave study.",
        "layout": "image"
      },
      {
        "src": "cube 2.JPG",
        "caption": "Layered cube study.",
        "layout": "image"
      },
      {
        "src": "cube 3.JPG",
        "caption": "Open cube study.",
        "layout": "image"
      },
      {
        "src": "pinched cube.JPG",
        "caption": "Pinched cube study.",
        "layout": "image"
      },
      {
        "src": "hero.jpg",
        "caption": "Final model.",
        "layout": "image"
      }
    ],
    "images": [
      {
        "src": "hero.jpg",
        "caption": "Final model"
      },
      {
        "src": "hero 2.JPG",
        "caption": "Atmospheric model"
      },
      {
        "src": "iso_section_clean_scan.jpg",
        "caption": "Isometric section"
      },
      {
        "src": "cube 1.JPG",
        "caption": "Cube weave study"
      }
    ],
    "position": {
      "x": 62,
      "y": 72,
      "rotation": 6
    },
    "shape": "assembly",
    "workArchiveOnly": true,
    "workThumbnail": "assets/images/work-heroes/woven-pavilion.webp",
    "workThumbnailAlt": "assets/images/work-heroes-alt/woven-pavilion.webp",
    "workListThumbnail": "assets/images/work-covers/woven-pavilion.webp",
    "overviewImageAlt": "Black-and-white physical model of Woven Pavilion's folded wall enclosures",
    "workImageAlt": "Black-and-white physical model of Woven Pavilion's folded wall enclosures"
  }
];

window.ARCHIVED_PORTFOLIO_PROJECTS = [
  {
    "id": "ephemeral-diptypque",
    "siteHidden": true,
    "workCategory": "Academic",
    "title": "Ephemeral Diptyque",
    "year": "2024",
    "studio": "Cornell Architecture",
    "type": "Study / installation",
    "themes": [
      "sequence",
      "atmosphere",
      "image"
    ],
    "summary": "An architectural image sequence study exploring atmosphere, temporality, pairing, and spatial reading.",
    "question": "How can a temporary image sequence shape architectural reading?",
    "operation": "Use atmosphere, sequence, and image pairing as a spatial study.",
    "position": {
      "x": 67,
      "y": 88,
      "rotation": -4
    },
    "shape": "porous",
    "imageBase": "assets/images/Projects/Ephemeral Diptypque/"
  }
];

window.ARCHITECTURE_WORDS = [
  "collaboration",
  "spectatorship",
  "identity",
  "choreography",
  "agency",
  "resilience",
  "threshold",
  "memory",
  "infrastructure",
  "ritual",
  "occupation",
  "sequence",
  "translation",
  "assembly",
  "friction",
  "care",
  "negotiation",
  "typology",
  "ground",
  "measure",
  "atmosphere",
  "commons",
  "territory",
  "adaptation",
  "misreading",
  "repair",
  "play",
  "extraction",
  "porosity",
  "encounter"
];
