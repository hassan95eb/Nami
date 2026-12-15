import Image from "next/image";

// Run before the hero paints. The native dialog keeps background controls inert.
const openIntro = `(() => {
  const dialog = document.getElementById("home-intro");
  if (!dialog || !dialog.showModal) return;
  try {
    if (localStorage.getItem("parisa-nami:intro")) return;
    localStorage.setItem("parisa-nami:intro", "seen");
  } catch { return; }
  dialog.showModal();
  setTimeout(() => dialog.close(), 5000);
})();`;

export function HomeIntro() {
  return (
    <>
      <link rel="preload" as="image" href="/images/hero/artist-at-work.gif?v=single-play" media="(prefers-reduced-motion: no-preference)" />
      <dialog id="home-intro" aria-label="Parisa Nami" dir="ltr">
        <Image src="/parisa-nami-logo.png" alt="" width={50} height={50} loading="eager" />
        <span>Parisa Nami</span>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: openIntro }} />
    </>
  );
}
