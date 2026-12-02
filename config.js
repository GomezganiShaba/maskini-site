// ─────────────────────────────────────────────────────────────
//  Maskini download settings. This is the only file to edit
//  when you publish a new APK.
// ─────────────────────────────────────────────────────────────
window.MASKINI = {
  version: "0.2.0",

  // Where the APK lives. GitHub Releases is recommended (APKs are
  // too big for a git repo). The "latest/download" form always
  // serves the newest release, so it never needs changing as long
  // as every release attaches a file named exactly "Maskini.apk".
  // Set to "" to show "Coming soon" instead of a download button.
  apkUrl: "https://github.com/GomezganiShaba/maskini-site/releases/latest/download/Maskini.apk",

  // Shown under the button. Leave "" to hide.
  sizeMB: "",          // e.g. "84"
  sha256: "",          // run: sha256sum Maskini.apk
  released: "",        // e.g. "2 December 2026"

  minAndroid: "Android 8.0 or newer",
};
