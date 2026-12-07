const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const soundToggle = document.createElement("button");

soundToggle.className = "sound-toggle";
soundToggle.type = "button";
soundToggle.disabled = true;
soundToggle.setAttribute("aria-pressed", "false");
soundToggle.setAttribute("aria-label", "Spotify playlist is loading");
soundToggle.textContent = "Loading Spotify…";
document.body.append(soundToggle);

let spotifyController;
let soundEnabled = false;
let pendingPlayback;
let routeRequestId = 0;
let revealObserver;

function updateSoundToggle(isPlaying) {
  soundEnabled = isPlaying;
  pendingPlayback = undefined;
  soundToggle.disabled = false;
  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundToggle.setAttribute("aria-label", isPlaying ? "Turn playlist sound off" : "Turn playlist sound on");
  soundToggle.textContent = isPlaying ? "Sound on" : "Sound off";
}

function setSoundUnavailable(message) {
  soundToggle.disabled = true;
  soundToggle.setAttribute("aria-pressed", "false");
  soundToggle.setAttribute("aria-label", message);
  soundToggle.textContent = "Spotify unavailable";
}

function initializeSpotifyPlayer() {
  const section = document.querySelector(".spotify-section");
  const playerElement = document.querySelector("#spotify-player");
  const playlist = section?.dataset.spotifyUrl?.trim();
  if (!section || !playerElement || !playlist) {
    setSoundUnavailable("No Spotify playlist is configured");
    return;
  }

  let playlistUrl;
  try {
    playlistUrl = new URL(playlist);
  } catch {
    playlistUrl = null;
  }

  const playlistParts = playlistUrl?.pathname.split("/").filter(Boolean) ?? [];
  const isSpotifyPlaylist =
    playlistUrl?.protocol === "https:" &&
    playlistUrl.hostname === "open.spotify.com" &&
    playlistParts[0] === "playlist" &&
    /^[a-zA-Z0-9]+$/.test(playlistParts[1] ?? "");

  if (!isSpotifyPlaylist) {
    setSoundUnavailable("Set a valid public Spotify playlist URL to enable sound");
    return;
  }

  window.onSpotifyIframeApiReady = (iframeApi) => {
    iframeApi.createController(playerElement, {
      url: playlistUrl.href,
      width: "100%",
      height: 152
    }, (controller) => {
      spotifyController = controller;
      controller.addListener("playback_update", (event) => {
        updateSoundToggle(!event.data.isPaused);
      });
      updateSoundToggle(false);
    });
  };

  const spotifyScript = document.createElement("script");
  spotifyScript.async = true;
  spotifyScript.src = "https://open.spotify.com/embed/iframe-api/v1";
  spotifyScript.onerror = () => setSoundUnavailable("Spotify could not be loaded");
  document.body.append(spotifyScript);
}

soundToggle.addEventListener("click", () => {
  if (!spotifyController) return;

  const shouldPlay = !soundEnabled;
  pendingPlayback = shouldPlay;
  soundToggle.disabled = true;
  soundToggle.textContent = shouldPlay ? "Starting…" : "Pausing…";
  soundToggle.setAttribute("aria-label", shouldPlay ? "Starting Spotify playlist" : "Pausing Spotify playlist");
  if (shouldPlay) spotifyController.resume();
  else spotifyController.pause();

  window.setTimeout(() => {
    if (pendingPlayback !== shouldPlay) return;
    pendingPlayback = undefined;
    soundToggle.disabled = false;
    soundToggle.setAttribute("aria-label", shouldPlay
      ? "Spotify did not start. Try again or use the embedded player."
      : "Turn playlist sound off");
    soundToggle.textContent = soundEnabled ? "Sound on" : shouldPlay ? "Try again" : "Sound off";
  }, 2000);
});

function initializePinterestEmbed() {
  const pinterestEmbeds = document.querySelectorAll(".pinterest-embed[data-pinterest-board]");
  let hasValidBoard = false;

  pinterestEmbeds.forEach((pinterestEmbed) => {
    const board = pinterestEmbed.dataset.pinterestBoard.trim();
    let boardUrl;
    try {
      boardUrl = new URL(board);
    } catch {
      boardUrl = null;
    }

    const pathParts = boardUrl?.pathname.split("/").filter(Boolean) ?? [];
    const isPublicBoardUrl =
      boardUrl?.protocol === "https:" &&
      (boardUrl.hostname === "pinterest.com" || boardUrl.hostname === "www.pinterest.com") &&
      pathParts.length >= 2;

    if (!isPublicBoardUrl) {
      pinterestEmbed.textContent = "Pinterest needs a valid public board URL.";
      pinterestEmbed.setAttribute("role", "status");
      return;
    }

    const boardLink = document.createElement("a");
    boardLink.href = boardUrl.href;
    boardLink.dataset.pinDo = "embedBoard";
    const boardName =
      pinterestEmbed.closest(".pinterest-board-card")?.querySelector("h2")?.textContent?.trim() ??
      pathParts[pathParts.length - 1].replace(/[-_]/g, " ");
    boardLink.setAttribute("aria-label", `View pins from the ${boardName} Pinterest board`);
    pinterestEmbed.classList.remove("placeholder");
    pinterestEmbed.replaceChildren(boardLink);
    hasValidBoard = true;
  });

  if (!hasValidBoard) return;

  if (!document.querySelector("script[data-pinterest-embed]")) {
    const pinterestScript = document.createElement("script");
    pinterestScript.async = true;
    pinterestScript.dataset.pinterestEmbed = "true";
    pinterestScript.src = "https://assets.pinterest.com/js/pinit.js";
    document.body.append(pinterestScript);
  } else {
    window.PinUtils?.build();
  }
}

function initializeScrollReveals() {
  revealObserver?.disconnect();
  document.body.classList.remove("has-reveal");

  const targets = document.querySelectorAll(
    ".hero-copy, .hero-art, .section-block, .contact-section, .case-card, .video-card, .service-card, .process-list li, .work-card, .case-hero > *, .case-narrative > *"
  );
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!targets.length || !("IntersectionObserver" in window) || prefersReducedMotion) return;

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

  targets.forEach((target) => {
    target.classList.add("reveal-on-scroll");
    revealObserver.observe(target);
  });
  document.body.classList.add("has-reveal");
}

function closeNavigation() {
  menuToggle?.setAttribute("aria-expanded", "false");
  navigation?.classList.remove("is-open");
}

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation?.classList.toggle("is-open", !isExpanded);
});

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const projectToggle = event.target.closest(".project-toggle");
  if (projectToggle) {
    const isExpanded = projectToggle.getAttribute("aria-expanded") === "true";
    const details = document.getElementById(projectToggle.getAttribute("aria-controls"));

    document.querySelectorAll(".project-toggle").forEach((otherToggle) => {
      if (otherToggle === projectToggle) return;
      otherToggle.setAttribute("aria-expanded", "false");
      const otherDetails = document.getElementById(otherToggle.getAttribute("aria-controls"));
      if (otherDetails) otherDetails.hidden = true;
    });

    projectToggle.setAttribute("aria-expanded", String(!isExpanded));
    if (details) details.hidden = isExpanded;
  }

  const anchor = event.target.closest("a[href]");
  if (!anchor) return;
  if (navigation?.contains(anchor)) closeNavigation();
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    anchor.target ||
    anchor.hasAttribute("download")
  ) return;

  const targetUrl = new URL(anchor.href, window.location.href);
  if (targetUrl.origin !== window.location.origin || !targetUrl.pathname.endsWith(".html")) return;

  if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
    if (!targetUrl.hash) return;
    event.preventDefault();
    window.history.pushState({}, "", targetUrl.href);
    document.getElementById(decodeURIComponent(targetUrl.hash.slice(1)))?.scrollIntoView();
    return;
  }

  if (window.location.protocol === "file:") return;
  event.preventDefault();
  void navigateTo(targetUrl, true);
});

document.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || !(event.target instanceof Element)) return;
  event.target.closest(".gallery-window")?.classList.toggle("is-paused");
});

window.addEventListener("popstate", () => {
  if (window.location.protocol === "file:") return;
  void navigateTo(new URL(window.location.href), false);
});

async function loadPageScripts(pageDocument, pageUrl) {
  const scriptUrls = [...pageDocument.querySelectorAll("script[src]")]
    .map((script) => new URL(script.getAttribute("src"), pageUrl))
    .filter((scriptUrl) => !scriptUrl.pathname.endsWith("/js/main.js"));

  for (const scriptUrl of scriptUrls) {
    scriptUrl.searchParams.set("view", String(routeRequestId));
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = false;
      script.src = scriptUrl.href;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Could not load page script: ${scriptUrl.href}`));
      document.body.append(script);
    });
  }
}

async function navigateTo(targetUrl, addHistoryEntry) {
  const requestId = ++routeRequestId;
  let pageDocument;

  try {
    const response = await fetch(targetUrl.href);
    if (!response.ok) throw new Error(`Page request failed with status ${response.status}`);
    pageDocument = new DOMParser().parseFromString(await response.text(), "text/html");
    if (!pageDocument.querySelector("#main")) throw new Error("The requested page has no main content");
  } catch (error) {
    if (requestId !== routeRequestId) return;
    console.error("Client-side navigation failed; loading the page normally.", error);
    window.location.assign(targetUrl.href);
    return;
  }

  if (requestId !== routeRequestId) return;
  if (addHistoryEntry) window.history.pushState({}, "", targetUrl.href);
  document.title = pageDocument.title;
  document.querySelector("#main").replaceWith(document.importNode(pageDocument.querySelector("#main"), true));

  const description = pageDocument.querySelector('meta[name="description"]');
  const currentDescription = document.querySelector('meta[name="description"]');
  if (description && currentDescription) currentDescription.content = description.content;

  navigation?.querySelectorAll("a").forEach((link) => link.removeAttribute("aria-current"));
  const activeLink = [...(navigation?.querySelectorAll("a") ?? [])].find((link) => {
    const linkUrl = new URL(link.href, window.location.href);
    return !linkUrl.hash && linkUrl.pathname === targetUrl.pathname;
  });
  activeLink?.setAttribute("aria-current", "page");
  closeNavigation();

  try {
    await loadPageScripts(pageDocument, targetUrl);
  } catch (error) {
    console.error("A page-specific script failed; loading the page normally.", error);
    window.location.assign(targetUrl.href);
    return;
  }

  initializeScrollReveals();
  initializePinterestEmbed();
  document.querySelector("#current-year")?.replaceChildren(String(new Date().getFullYear()));
  if (targetUrl.hash) {
    document.getElementById(decodeURIComponent(targetUrl.hash.slice(1)))?.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

initializeSpotifyPlayer();
initializePinterestEmbed();
initializeScrollReveals();
document.querySelector("#current-year")?.replaceChildren(String(new Date().getFullYear()));
