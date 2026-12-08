import Image from "next/image";
import { CheckCircle2, Download, ShieldCheck, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ANDROID_APP } from "@/lib/android-app";

const STEPS = [
  ["Download the APK", "Tap the button below on your Android phone. The file is saved to Downloads."],
  ["Open the file", "Open it from your notifications or the Files app."],
  ["Allow the install", "If Android asks, allow installs from your browser or Files app for this one download."],
  ["Sign in", "Open AgriFlow AI and log in with your existing account, or create a new one."],
];

export function AndroidDownload() {
  return (
    <section id="download" className="scroll-mt-24 px-3 py-6 sm:px-4">
      <div className="iridescent relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/80 px-5 py-14 shadow-[var(--shadow-float)] sm:px-10 lg:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-medium text-navy-600 shadow-sm ring-1 ring-black/[0.03]">
              <Smartphone className="size-4 text-forest-600" /> Android app
            </span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">Take AgriFlow AI to the field.</h2>
            <p className="mt-4 max-w-xl text-navy-600">
              The AgriFlow AI app puts your farm records, the AI assistant, crop health checks and the marketplace on your phone. Use the same account as the website.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="accent">
                <a href="/download/android" download>
                  <Download /> Download APK for Android
                </a>
              </Button>
              <p className="text-sm text-navy-500">
                Version {ANDROID_APP.version} · {ANDROID_APP.size} · free
              </p>
            </div>

            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-white/70 p-4 ring-1 ring-black/[0.03]">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block text-sm font-semibold">{t}</span>
                    <span className="mt-0.5 block text-sm text-navy-600">{d}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6 space-y-2 text-xs text-navy-500">
              <p className="flex gap-2">
                <ShieldCheck className="size-4 shrink-0 text-forest-600" /> Download only from this page. The app is not on Google Play yet, so Android shows an install prompt for apps from outside the Play Store.
              </p>
              <p className="flex gap-2 break-all">
                <CheckCircle2 className="size-4 shrink-0 text-forest-600" /> SHA-256: {ANDROID_APP.sha256}
              </p>
            </div>
          </div>

          <div className="relative mx-auto flex h-[420px] w-full max-w-md items-end justify-center sm:h-[500px]">
            <Phone src="/app-screens/marketplace.webp" alt="AgriFlow AI app marketplace screen" className="absolute bottom-6 left-0 hidden w-[42%] -rotate-6 sm:block" />
            <Phone src="/app-screens/assistant.webp" alt="AgriFlow AI app AI assistant screen" className="relative z-10 w-[60%] sm:w-[48%]" />
            <Phone src="/app-screens/my-farm.webp" alt="AgriFlow AI app My Farm screen" className="absolute bottom-6 right-0 hidden w-[42%] rotate-6 sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[2rem] bg-ink p-1.5 shadow-[var(--shadow-float)] ${className}`}>
      <Image src={src} alt={alt} width={540} height={1170} className="h-auto w-full rounded-[1.6rem]" sizes="(min-width: 640px) 220px, 60vw" />
    </div>
  );
}
