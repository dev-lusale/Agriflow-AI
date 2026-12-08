/**
 * Android app download details, shown on the homepage and used by /download/android.
 * To publish a new build, set ANDROID_APK_URL (and the version/size/sha vars) in Vercel,
 * or update the defaults below. Defaults point to the latest Flutter build on GitHub Releases.
 */
export const ANDROID_APP = {
  url:
    process.env.ANDROID_APK_URL ??
    "https://github.com/dev-lusale/Agriflow-AI/releases/download/flutter-latest/AgriFlowAI-1.0.18-debug.apk",
  version: process.env.ANDROID_APK_VERSION ?? "1.0.18",
  size: process.env.ANDROID_APK_SIZE ?? "170 MB",
  sha256: process.env.ANDROID_APK_SHA256 ?? "a4be76ff6096b249068d77a36820c173291e988be5917b9206f1aac11246a817",
};
