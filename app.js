(function () {
  "use strict";

  function cleanStr(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function applyReleaseConfig() {
    var cfg = window.FILEFETCH_RELEASE || {};
    var artifactUrl = cleanStr(cfg.artifactUrl);
    var fileName = cleanStr(cfg.fileName);
    var version = cleanStr(cfg.version);
    var fileSize = cleanStr(cfg.fileSize);
    var fileType = cleanStr(cfg.fileType);
    var packageKind = cleanStr(cfg.packageKind).toLowerCase();
    var supportedWindows = cleanStr(cfg.supportedWindows);
    var checksumSha256 = cleanStr(cfg.checksumSha256);
    var releaseNotesUrl = cleanStr(cfg.releaseNotesUrl);
    var supportUrl = cleanStr(cfg.supportUrl);
    var licenseUrl = cleanStr(cfg.licenseUrl);
    var licenseLabel = cleanStr(cfg.licenseLabel);

    var hasArtifact = artifactUrl.length > 0;

    // 1. Configure every download button from one source of truth
    var downloadButtons = document.querySelectorAll("[data-download-btn]");
    downloadButtons.forEach(function (btn) {
      var labelSpan = btn.querySelector("[data-download-label-text]") || btn;
      var activeLabel = btn.getAttribute("data-download-label") || "Download for Windows";

      if (hasArtifact) {
        btn.setAttribute("href", artifactUrl);
        btn.removeAttribute("aria-disabled");
        btn.removeAttribute("tabindex");
        if (fileName && !/^https?:\/\//i.test(artifactUrl)) {
          btn.setAttribute("download", fileName);
        } else {
          btn.removeAttribute("download");
        }
        labelSpan.textContent = activeLabel;
      } else {
        btn.removeAttribute("href");
        btn.removeAttribute("download");
        btn.setAttribute("aria-disabled", "true");
        btn.setAttribute("tabindex", "-1");
        labelSpan.textContent = "Download coming soon";
      }
    });

    // 2. Render only verified release metadata fields
    var metaParts = [];
    if (version) metaParts.push("Version " + version);
    if (fileType) metaParts.push(fileType);
    if (fileSize) metaParts.push(fileSize);
    if (supportedWindows) metaParts.push(supportedWindows);

    var metaContainers = document.querySelectorAll("[data-release-meta]");
    metaContainers.forEach(function (el) {
      el.innerHTML = "";
      metaParts.forEach(function (part, idx) {
        if (idx > 0) {
          var sep = document.createElement("span");
          sep.className = "release-meta-sep";
          sep.setAttribute("aria-hidden", "true");
          sep.textContent = "\u00B7";
          el.appendChild(sep);
        }
        var span = document.createElement("span");
        span.className = "release-meta-item";
        span.textContent = part;
        el.appendChild(span);
      });
    });

    // 3. Coming-soon note (shown only when artifactUrl is missing)
    document.querySelectorAll("[data-coming-soon-note]").forEach(function (el) {
      el.hidden = hasArtifact;
    });

    // 4. Tailor setup package badge and instructions to actual supplied release format
    var formatBadge = document.querySelector("[data-package-format-badge]");
    if (formatBadge) {
      if (fileType) {
        formatBadge.textContent = fileType;
        formatBadge.hidden = false;
      } else {
        formatBadge.hidden = true;
      }
    }

    var installerSteps = document.querySelector("[data-install-guide='installer']");
    var zipSteps = document.querySelector("[data-install-guide='zip']");
    var fallbackSteps = document.querySelector("[data-install-guide='unconfigured']");

    if (installerSteps && zipSteps && fallbackSteps) {
      var resolvedKind = hasArtifact ? packageKind : "";
      if (resolvedKind === "installer") {
        installerSteps.hidden = false;
        zipSteps.hidden = true;
        fallbackSteps.hidden = true;
      } else if (resolvedKind === "zip") {
        installerSteps.hidden = true;
        zipSteps.hidden = false;
        fallbackSteps.hidden = true;
      } else {
        installerSteps.hidden = true;
        zipSteps.hidden = true;
        fallbackSteps.hidden = false;
      }
    }

    document.querySelectorAll("[data-release-filename]").forEach(function (el) {
      if (fileName) {
        el.textContent = fileName;
      } else if (artifactUrl) {
        var derived = artifactUrl.split("/").pop();
        el.textContent = derived || "the Windows release file";
      }
    });

    // 5. Optional SHA-256 checksum box
    var checksumContainer = document.querySelector("[data-checksum-container]");
    var checksumValueEl = document.querySelector("[data-checksum-value]");
    var copyBtn = document.querySelector("[data-copy-checksum]");
    if (checksumContainer && checksumValueEl) {
      if (hasArtifact && checksumSha256) {
        checksumValueEl.textContent = checksumSha256;
        checksumContainer.hidden = false;
        if (copyBtn) {
          copyBtn.addEventListener("click", function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(checksumSha256).then(
                function () {
                  copyBtn.textContent = "Copied";
                  window.setTimeout(function () {
                    copyBtn.textContent = "Copy SHA-256";
                  }, 2000);
                },
                function () {
                  copyBtn.textContent = "Copy failed";
                }
              );
            }
          });
        }
      } else {
        checksumContainer.hidden = true;
      }
    }

    // 6. Optional destination links (only rendered when real URLs are configured)
    document.querySelectorAll("[data-release-notes-link]").forEach(function (el) {
      if (releaseNotesUrl) {
        el.setAttribute("href", releaseNotesUrl);
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });

    document.querySelectorAll("[data-support-link]").forEach(function (el) {
      if (supportUrl) {
        el.setAttribute("href", supportUrl);
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });

    document.querySelectorAll("[data-license-link]").forEach(function (el) {
      if (licenseUrl) {
        el.setAttribute("href", licenseUrl);
        if (licenseLabel) el.textContent = licenseLabel;
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });
  }

  function setupLightbox() {
    var lightbox = document.getElementById("screenshot-lightbox");
    if (!lightbox) return;

    var openTriggers = document.querySelectorAll("[data-open-lightbox]");
    var closeBtn = lightbox.querySelector("[data-close-lightbox]");
    var lastFocused = null;

    function openLightbox() {
      lastFocused = document.activeElement;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    openTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", openLightbox);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  function setupDocsToc() {
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".docs-toc-link[href^='#']"));
    if (!tocLinks.length || typeof IntersectionObserver === "undefined") return;

    var linkById = {};
    var sections = [];
    tocLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) {
        linkById[id] = link;
        sections.push(sec);
      }
    });

    function setActive(id) {
      tocLinks.forEach(function (l) {
        l.classList.toggle("is-active", l === linkById[id]);
      });
    }

    if (sections.length) setActive(sections[0].id);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0.01 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyReleaseConfig();
    setupLightbox();
    setupDocsToc();
  });
})();
