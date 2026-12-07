const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const soundToggle = document.createElement("button");

menuToggle?.setAttribute("aria-label", "Open navigation menu");

function applyTheme(theme, savePreference = false) {
  document.documentElement.dataset.theme = theme;
  themeToggle?.setAttribute("aria-checked", String(theme === "dark"));
  themeToggle?.setAttribute("title", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = theme === "dark" ? "#141714" : "#f5f3ed";

  if (!savePreference) return;
  try {
    window.localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    console.warn("Could not save the theme preference.", error);
  }
}

applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, true);
});

soundToggle.className = "sound-toggle";
soundToggle.type = "button";
soundToggle.disabled = true;
soundToggle.setAttribute("aria-pressed", "false");
soundToggle.setAttribute("aria-label", "Spotify playlist is loading");
function renderSoundToggle(iconName, label) {
  const icon = document.createElement("span");
  icon.className = "material-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = iconName;
  soundToggle.replaceChildren(icon, document.createTextNode(label));
}

renderSoundToggle("music_note", "Loading Spotify…");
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
  renderSoundToggle(isPlaying ? "volume_up" : "volume_off", isPlaying ? "Sound on" : "Sound off");
}

function setSoundUnavailable(message) {
  soundToggle.disabled = true;
  soundToggle.setAttribute("aria-pressed", "false");
  soundToggle.setAttribute("aria-label", message);
  renderSoundToggle("music_off", "Spotify unavailable");
}

function initializeSpotifyPlayer() {
  const playerElement = document.querySelector("#spotify-player");
  const playlist = playerElement?.dataset.spotifyUrl?.trim();
  if (!playerElement || !playlist) {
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
      const spotifyIframe = document.querySelector(".spotify-audio iframe");
      spotifyIframe?.setAttribute("aria-hidden", "true");
      spotifyIframe?.setAttribute("tabindex", "-1");
      controller.addListener("playback_update", (event) => {
        updateSoundToggle(!event.data.isPaused);
      });
      updateSoundToggle(false);
      controller.resume();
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
  renderSoundToggle("hourglass_top", shouldPlay ? "Starting…" : "Pausing…");
  soundToggle.setAttribute("aria-label", shouldPlay ? "Starting Spotify playlist" : "Pausing Spotify playlist");
  if (shouldPlay) spotifyController.resume();
  else spotifyController.pause();

  window.setTimeout(() => {
    if (pendingPlayback !== shouldPlay) return;
    pendingPlayback = undefined;
    soundToggle.disabled = false;
    soundToggle.setAttribute("aria-label", shouldPlay
      ? "Spotify did not start. Try again."
      : "Turn playlist sound off");
    renderSoundToggle(
      soundEnabled ? "volume_up" : "volume_off",
      soundEnabled ? "Sound on" : shouldPlay ? "Try again" : "Sound off"
    );
  }, 2000);
});

function initializeWelcomeScreen() {
  try {
    if (window.sessionStorage.getItem("portfolio-welcome-seen") === "true") return;
    window.sessionStorage.setItem("portfolio-welcome-seen", "true");
  } catch (error) {
    console.warn("Could not save the welcome-screen state; skipping the intro.", error);
    return;
  }

  const intro = document.createElement("div");
  intro.className = "site-intro";
  intro.setAttribute("role", "status");
  intro.setAttribute("aria-live", "polite");

  const welcomeText = document.createElement("p");
  welcomeText.textContent = "Welcome to Tobi Miracle’s World";

  const loader = document.createElement("div");
  loader.className = "site-intro-loader";

  const progressLabel = document.createElement("div");
  progressLabel.className = "site-intro-progress-label";

  const loadingText = document.createElement("span");
  loadingText.textContent = "Loading";

  const progressText = document.createElement("span");
  progressText.textContent = "0%";
  progressText.setAttribute("aria-hidden", "true");
  progressLabel.append(loadingText, progressText);

  const progressTrack = document.createElement("div");
  progressTrack.className = "site-intro-progress-track";
  progressTrack.setAttribute("role", "progressbar");
  progressTrack.setAttribute("aria-label", "Loading portfolio");
  progressTrack.setAttribute("aria-valuemin", "0");
  progressTrack.setAttribute("aria-valuemax", "100");
  progressTrack.setAttribute("aria-valuenow", "0");

  const progressFill = document.createElement("div");
  progressFill.className = "site-intro-progress-fill";
  progressTrack.append(progressFill);
  loader.append(progressLabel, progressTrack);
  intro.append(welcomeText, loader);
  document.body.append(intro);
  document.body.classList.add("intro-active");

  const removeIntro = () => {
    intro.remove();
    document.body.classList.remove("intro-active");
  };
  const durationMs = 4000;
  const startTime = performance.now();
  const updateProgress = (currentTime) => {
    const progress = Math.min(100, Math.floor(((currentTime - startTime) / durationMs) * 100));
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(progress));

    if (progress < 100) {
      window.requestAnimationFrame(updateProgress);
      return;
    }

    window.setTimeout(() => {
      intro.classList.add("is-leaving");
      window.setTimeout(removeIntro, 400);
    }, 100);
  };
  window.requestAnimationFrame(updateProgress);
}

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
    ".hero-copy, .hero-art, .section-block, .contact-section, .project, .case-card, .video-card, .process-list li, .work-card, .gallery-intro, .gallery-piece, .gallery-embed-card, .case-hero > *, .case-narrative > *, .about-hero-copy, .about-portrait, .about-highlight, .experience-item, .about-details-grid > div, .volunteer-card, .contact-page-intro, .contact-detail-card, .contact-online, .contact-page-note, .pinterest-board-card"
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

  targets.forEach((target, index) => {
    target.classList.add("reveal-on-scroll");
    target.style.setProperty("--reveal-delay", `${(index % 5) * 85}ms`);
    revealObserver.observe(target);
  });
  document.body.classList.add("has-reveal");
}

function scrollToTopImmediately() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

function closeNavigation() {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation menu");
  navigation?.classList.remove("is-open");
}

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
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
    if (!targetUrl.hash) {
      if (navigation?.contains(anchor)) {
        event.preventDefault();
        scrollToTopImmediately();
      }
      return;
    }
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
    scrollToTopImmediately();
  }
}

initializeWelcomeScreen();
initializeSpotifyPlayer();
initializePinterestEmbed();
initializeScrollReveals();
document.querySelector("#current-year")?.replaceChildren(String(new Date().getFullYear()));
