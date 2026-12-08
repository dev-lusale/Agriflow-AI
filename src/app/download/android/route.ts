import { NextResponse } from "next/server";
import { ANDROID_APP } from "@/lib/android-app";

/** Stable download link for the Android app: /download/android → latest APK. */
export function GET() {
  return NextResponse.redirect(ANDROID_APP.url, 307);
}
