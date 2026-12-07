(() => {
const caseStudies = {
  "brand-project-one": {
    title: "Brand project one",
    category: "Brand identity",
    client: "Client name placeholder",
    services: "Brand strategy, visual identity",
    year: "2026",
    role: "Strategy, design and delivery",
    summary: "A complete identity project shaped around a clear idea, a distinct visual language and the needs of its audience.",
    brief: "Introduce the business and the opportunity. Outline what the client needed, who they needed to reach and what success would look like.",
    challenge: "Describe how the brand needed to stand out in its category, and which audience or communication challenges the identity had to address.",
    audience: "Add the audience insight that helped focus the work and make the visual direction relevant.",
    strategy: "Set out the strategic idea and the positioning choices that gave the design a clear foundation.",
    concept: "Explain the creative concept, its references and the tone it was designed to communicate.",
    identity: "Show how the logo, colours, typography and supporting graphic elements form a consistent identity.",
    outcome: "Summarise how the finished system meets the brief and how it can support the brand across its key touchpoints.",
    deliverables: ["Primary logo and supporting marks", "Colour and typography system", "Brand applications and guidelines"],
    closing: "A distinctive identity built to make the brand easier to recognise."
  },
  "brand-project-two": {
    title: "Brand project two",
    category: "Brand identity",
    client: "Client name placeholder",
    services: "Brand identity, art direction",
    year: "2026",
    role: "Creative direction and design",
    summary: "An identity refresh that gives a growing business a more confident and consistent way to show up.",
    brief: "Describe why the client needed a refreshed identity, what had changed in the business and what the new brand needed to communicate.",
    challenge: "Explain how the work balanced existing customer recognition with the need for a clearer, more ownable visual presence.",
    audience: "Describe the customers the brand wanted to connect with and what matters most to them.",
    strategy: "Outline the brand idea, positioning and creative principles that guided the refresh.",
    concept: "Describe how the concept translates the strategy into a recognisable and flexible visual language.",
    identity: "Introduce the core marks, colour palette, typography and graphic details that make the identity cohesive.",
    outcome: "Explain how the new identity improves clarity and consistency across the brand's everyday communications.",
    deliverables: ["Identity refresh and logo suite", "Art direction and visual assets", "Flexible brand-use guidance"],
    closing: "A clearer, more confident brand system designed to grow with the business."
  },
  "brand-project-three": {
    title: "Brand project three",
    category: "Graphic design",
    client: "Client name placeholder",
    services: "Graphic design, art direction",
    year: "2026",
    role: "Concept, design and production",
    summary: "A focused visual design project that brings a message forward and makes its key information easy to follow.",
    brief: "Introduce the communication need, its audience and where the finished design would appear.",
    challenge: "Describe the message hierarchy, format requirements and attention challenges the design needed to address.",
    audience: "Explain who the work needed to reach and what they should understand or do next.",
    strategy: "Describe the visual priorities and information structure established before design began.",
    concept: "Explain the design direction, imagery and typography choices that bring the message together.",
    identity: "Show the type, colour and graphic elements used to create a consistent visual treatment.",
    outcome: "Summarise the delivered artwork and how it supports the communication goal across its intended formats.",
    deliverables: ["Key campaign artwork", "Social and digital formats", "Production-ready design files"],
    closing: "A clear visual story that gets the essential message noticed."
  },
  "brand-project-four": {
    title: "Brand project four",
    category: "Brand identity",
    client: "Client name placeholder",
    services: "Logo design, visual identity",
    year: "2026",
    role: "Research, concept and design",
    summary: "A new visual identity that turns a promising idea into a practical and recognisable brand foundation.",
    brief: "Describe the organisation, its ambitions and the essential pieces needed for its first identity system.",
    challenge: "Explain how to establish a distinct look and feel while keeping the system useful across different sizes and contexts.",
    audience: "Define the audience and the expectations the brand should meet in its first impression.",
    strategy: "Describe the key brand attributes and design principles that shaped the identity.",
    concept: "Explain the central visual idea and how it connects to the brand's purpose.",
    identity: "Present the logo, colours, typography and supporting assets that make the identity usable and coherent.",
    outcome: "Outline how the system equips the client to introduce the brand consistently across its first touchpoints.",
    deliverables: ["Logo and alternate lockups", "Colour and typography palette", "Starter brand application set"],
    closing: "A practical foundation for a brand's next chapter."
  },
  "campaign-project-one": {
    title: "Campaign project one",
    category: "Campaign",
    client: "Client name placeholder",
    services: "Campaign concept, graphic design",
    year: "2026",
    role: "Creative direction and design",
    summary: "A campaign concept designed to make an event or offer feel clear, relevant and worth responding to.",
    brief: "Describe the campaign goal, key message, audience and the formats required for launch.",
    challenge: "Explain what needed to be communicated quickly and which competing messages had to be prioritised.",
    audience: "Describe the people the campaign needed to reach and the action it should encourage.",
    strategy: "Outline the central message, campaign hierarchy and approach for a consistent rollout.",
    concept: "Describe the campaign idea, visual hook and how the creative connects across formats.",
    identity: "Show the typography, palette, imagery and layout rules used to keep the campaign recognisable.",
    outcome: "Summarise the campaign assets delivered and add performance outcomes when they are available.",
    deliverables: ["Campaign key visual", "Social post and story formats", "Adaptable promotional templates"],
    closing: "One clear campaign idea, carried consistently across every touchpoint."
  },
  "campaign-project-two": {
    title: "Campaign project two",
    category: "Graphic design",
    client: "Client name placeholder",
    services: "Editorial design, graphic design",
    year: "2026",
    role: "Layout, typography and production",
    summary: "A visual storytelling project that gives its content a considered structure and an engaging presentation.",
    brief: "Introduce the content and the reason it needed a new visual treatment or designed format.",
    challenge: "Explain how the design needed to organise the information and keep it engaging for its readers.",
    audience: "Describe who will read or use this work and how they are likely to encounter it.",
    strategy: "Outline the content hierarchy, format decisions and editorial principles used to guide the design.",
    concept: "Explain the layout concept and the role of typography, colour and image-making.",
    identity: "Show the design components and repeatable layout elements that hold the work together.",
    outcome: "Describe the finished publication or asset set and how its structure makes the content more accessible.",
    deliverables: ["Editorial design system", "Designed page or content layouts", "Export-ready digital and print files"],
    closing: "A thoughtful visual structure that lets the content speak."
  },
  "campaign-project-three": {
    title: "Campaign project three",
    category: "Campaign",
    client: "Client name placeholder",
    services: "Event campaign, promotional design",
    year: "2026",
    role: "Concept and campaign design",
    summary: "An event promotion system that brings the atmosphere forward while keeping the practical details easy to find.",
    brief: "Describe the event, its audience, and the details that promotional materials needed to communicate.",
    challenge: "Explain how the design balanced event personality with the date, location, ticket or registration information.",
    audience: "Outline who the event is for and what would make the experience compelling to them.",
    strategy: "Describe the message order and creative direction used to make the event feel easy to understand and join.",
    concept: "Explain the visual hook and how it expresses the event's energy across different formats.",
    identity: "Show the campaign graphics, typography and palette that make each event asset feel related.",
    outcome: "Summarise the promotional package and add attendance, reach or engagement results when available.",
    deliverables: ["Event key visual", "Promotional social media assets", "Information and ticket graphics"],
    closing: "An event identity that makes the experience feel real before it begins."
  },
  "campaign-project-four": {
    title: "Campaign project four",
    category: "Graphic design",
    client: "Client name placeholder",
    services: "Digital design, social media graphics",
    year: "2026",
    role: "Visual design and production",
    summary: "A flexible set of digital graphics built to make repeated communication more consistent and distinctive.",
    brief: "Describe the communication need, posting context and range of content the design system needed to support.",
    challenge: "Explain how to maintain variety and legibility while giving different messages a recognisable visual thread.",
    audience: "Describe who the content is for and the devices or channels where it will be seen.",
    strategy: "Outline the content categories and design rules used to make the assets efficient to create and easy to recognise.",
    concept: "Describe the visual approach and the components that allow the graphics to adapt to different messages.",
    identity: "Show the reusable typography, colour, image and layout choices that define the graphic system.",
    outcome: "Summarise the digital assets delivered and how the system supports future content creation.",
    deliverables: ["Reusable social graphic templates", "Digital campaign artwork", "Asset export and usage notes"],
    closing: "A flexible graphic system for consistent digital communication."
  }
};

const projectId = new URLSearchParams(window.location.search).get("project");
const project = projectId ? caseStudies[projectId] : undefined;
const caseContent = document.querySelector(".case-content");
const notFound = document.querySelector(".case-not-found");

if (!project) {
  if (caseContent) caseContent.hidden = true;
  if (notFound) notFound.hidden = false;
} else {
  document.title = `${project.title} | Case Study | Tobi Miracle`;
  document.querySelectorAll("[data-case]").forEach((element) => {
    const field = element.getAttribute("data-case");
    if (field && field in project) element.textContent = project[field];
  });

  const deliverables = document.querySelector("[data-case-list='deliverables']");
  if (deliverables) {
    deliverables.replaceChildren(...project.deliverables.map((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    }));
  }

  const projectIds = Object.keys(caseStudies);
  const projectIndex = projectIds.indexOf(projectId);
  const nextProject = caseStudies[projectIds[(projectIndex + 1) % projectIds.length]];
  const nextLink = document.querySelector(".next-case-link");
  if (nextLink) {
    nextLink.href = `case-study.html?project=${projectIds[(projectIndex + 1) % projectIds.length]}`;
    const arrow = document.createElement("span");
    arrow.className = "material-icon";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "arrow_outward";
    nextLink.replaceChildren(document.createTextNode(`Next: ${nextProject.title} `), arrow);
  }
}
})();
