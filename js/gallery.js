(() => {
  if (document.documentElement.dataset.galleryViewerInitialized) return;
  document.documentElement.dataset.galleryViewerInitialized = "true";

  const projectImages = {
    whoosh: [
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/42e3b7247262193.69d6c8157bdbf.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ebba76247262193.69d6c8157cd29.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/694f9c247262193.69d6c8157d1dd.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/1968e8247262193.69d6c8157c2da.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d9c3f1247262193.69d6c8157c7f9.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0148f6247262193.69d6c8157b8ca.png"
    ],
    "tbt-agro": [
      "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/3199df247261843.69d6c5ee994fb.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/f41a7e247261843.69d6c5ee998bf.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/c2f1c2247261843.69d6c5ee99c46.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/5e0c5c247261843.69d6c5ee1fec2.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400/ceae9e247261843.69d6c5ee203d5.png"
    ],
    "poster-designs": [
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/39974f247263325.69d6ceffda88b.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cfcda1247263325.69d6ceffdb543.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1e318f247263325.69d6ceffdaec2.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/109ed1247263325.69d6cf01722f3.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/01e0c9247263325.69d6cf01728e4.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3fabbe247263325.69d6cf0171bd7.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/171df0247263325.69d6cf0172d83.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8b301f247263325.69d6cf03221cb.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/be53c7247263325.69d6cf0321838.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c48842247263325.69d6cf0321cc9.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d70a6a247263325.69d6cf041eaf3.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8394e8247263325.69d6cf041dde9.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/889937247263325.69d6cf041e45c.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/2ea750247263325.69d6cf041d6da.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7b8987247263325.69d6cf057b71d.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/216716247263325.69d6cf057c0a6.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9516be247263325.69d6cf057b173.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d32881247263325.69d6cf057bc1d.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400/af32b4247263325.69d6cf082993a.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7fe5a7247263325.69d6cf082a503.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/41b60f247263325.69d6cf0829d81.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8b55af247263325.69d6cf082a17d.png"
    ],
    buildvista: [
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f8193e187603927.658c5151bb75d.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b479a1187603927.658c5151b5c0c.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9af420187603927.658c5151c22c8.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/873b25187603927.658c5151c01e4.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a0d27a187603927.658c5151bddd5.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/77de59187603927.658c5151b79fc.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a6193a187603927.658c5151ba9b3.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/02e73c187603927.658c5151bcab2.png"
    ]
  };

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest(".gallery-embed-card");
    const viewer = document.querySelector("#gallery-project-viewer");
    if (!viewer) return;

    if (card) {
      const title = viewer.querySelector("#gallery-project-title");
      const content = viewer.querySelector(".gallery-project-viewer-content");
      const behanceContent = viewer.querySelector(".behance-project-content");
      const pdfFrame = viewer.querySelector(".pdf-project-frame");
      if (!title || !content || !behanceContent || !pdfFrame) {
        console.error("The project viewer is missing required content.");
        return;
      }

      title.textContent = card.dataset.title || "Project preview";
      behanceContent.replaceChildren();
      pdfFrame.removeAttribute("src");

      if (card.dataset.behanceProject) {
        const images = projectImages[card.dataset.behanceProject];
        if (!images) {
          console.error("The selected Behance project has no embedded images.");
          return;
        }

        images.forEach((source, index) => {
          const image = document.createElement("img");
          image.src = source;
          image.alt = `${title.textContent} — design ${index + 1}`;
          image.loading = "lazy";
          image.decoding = "async";
          behanceContent.append(image);
        });
        behanceContent.hidden = false;
        pdfFrame.hidden = true;
      } else if (card.dataset.pdf) {
        const pdfUrl = new URL(card.dataset.pdf, document.baseURI);
        if (pdfUrl.origin !== window.location.origin || !pdfUrl.pathname.toLowerCase().endsWith(".pdf")) {
          console.error("The selected PDF must be a local PDF file.");
          return;
        }

        const mobilePreview = window.matchMedia("(max-width: 760px)").matches;
        pdfUrl.hash = mobilePreview
          ? "toolbar=0&navpanes=0&view=Fit&zoom=page-fit"
          : "toolbar=0&navpanes=0&view=FitH";
        pdfFrame.src = pdfUrl.href;
        pdfFrame.hidden = false;
        behanceContent.hidden = true;
      } else {
        console.error("The selected gallery card has no preview source.");
        return;
      }

      viewer.addEventListener("close", () => {
        pdfFrame.removeAttribute("src");
        behanceContent.replaceChildren();
      }, { once: true });
      viewer.showModal();
      return;
    }

    if (viewer.open && (event.target === viewer || event.target.closest(".gallery-project-viewer-close"))) {
      viewer.close();
    }
  });
})();
