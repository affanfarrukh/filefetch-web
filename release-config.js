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
  artifactUrl: "https://github.com/affanfarrukh/filefetch/releases/download/v1.3.0/FileFetch-Setup-1.3.0.exe",

  // Suggested filename for display and local download attributes.
  fileName: "FileFetch-Setup-1.3.0.exe",

  // Verified release version (e.g., "1.3.0"). Leave "" if not yet verified.
  version: "1.3.0",

  // Verified file size string (e.g., "24.0 MB"). Leave "" if not yet verified.
  fileSize: "24.0 MB",

  // Exact package format label shown in metadata and setup instructions:
  // e.g., "Windows Installer (.exe)" or "Portable ZIP (.zip)"
  fileType: "Windows Installer (.exe)",

  // Package kind used to tailor setup copy: "installer" | "zip" | ""
  packageKind: "installer",

  // Verified supported Windows versions. Leave "" if not yet verified.
  supportedWindows: "Windows 10 & 11 (64-bit)",

  // Optional SHA-256 checksum for verification. Leave "" to omit.
  checksumSha256: "C7B6D6579A29A836C75B21E877EA2A2BF4BEA0334AF42723DA2197EC5A55DC93",

  // Optional real URLs. Leave "" to omit these links from the page and footer.
  releaseNotesUrl: "https://github.com/affanfarrukh/filefetch/releases/tag/v1.3.0",
  supportUrl: "",
  licenseUrl: "./LICENSE.txt",
  licenseLabel: "MIT License",
};
