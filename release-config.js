/**
 * FileFetch — Single Release Configuration
 * ========================================
 * Edit this file whenever you publish a new Windows release.
 * Every download button, release metadata line, and optional link on the page
 * reads from window.FILEFETCH_RELEASE.
 *
 * Unconfigured / coming-soon behavior:
 * - Set `artifactUrl` to "" (empty string) to disable all download buttons and
 *   display "Download coming soon".
 * - Leave any unverified field as "" (empty string) to omit it from the page.
 */
window.FILEFETCH_RELEASE = {
  // Direct URL or relative path to the Windows installer or portable ZIP.
  // Example hosted URL: "https://github.com/affanfarrukh/filefetch/releases/download/v1.0.0/FileFetch-Setup-1.0.0.exe"
  artifactUrl: "./releases/FileFetch-Setup-1.0.0.exe",

  // Suggested filename for the browser download attribute (used for relative/same-origin files).
  fileName: "FileFetch-Setup-1.0.0.exe",

  // Verified release version (e.g., "1.0.0"). Leave "" if not yet verified.
  version: "1.0.0",

  // Verified file size string (e.g., "16.9 MB"). Leave "" if not yet verified.
  fileSize: "16.9 MB",

  // Exact package format label shown in metadata and setup instructions:
  // e.g., "Windows Installer (.exe)" or "Portable ZIP (.zip)"
  fileType: "Windows Installer (.exe)",

  // Package kind used to tailor setup copy: "installer" | "zip" | ""
  packageKind: "installer",

  // Verified supported Windows versions. Leave "" if not yet verified.
  supportedWindows: "Windows 10 & 11 (64-bit)",

  // Optional SHA-256 checksum for verification. Leave "" to omit.
  checksumSha256: "DB060D85666547C66B9BC364277F856B8D004C25C2B98D451F0B39B7CBA4541F",

  // Optional real URLs. Leave "" to omit these links from the page and footer.
  releaseNotesUrl: "",
  supportUrl: "",
  licenseUrl: "./LICENSE.txt",
  licenseLabel: "MIT License",
};
