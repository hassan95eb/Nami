import Image from "next/image";

// Run before first paint. Even if hydration fails, the dialog releases the page.
const openIntro = `(() => {
  const dialog = document.getElementById("home-intro");
  if (!dialog?.showModal || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (localStorage.getItem("parisa-nami:intro")) return;
    localStorage.setItem("parisa-nami:intro", "seen");
  } catch { return; }
  dialog.showModal();
  const start = performance.now();
  let finished = 0;
  let closing = false;
  function close() {
    if (closing || !dialog.open) return;
    closing = true;
    dialog.classList.add("leaving");
    setTimeout(() => dialog.close(), 350);
  }
  const deadline = setTimeout(close, 5000);
  dialog.addEventListener("close", () => clearTimeout(deadline), {once:true});
  function ready() {
    dialog.style.setProperty("--progress", ++finished / 4);
    if (finished === 4) setTimeout(close, Math.max(0, 3000 - (performance.now() - start)));
  }
  dialog.querySelector("img").decode().then(ready, ready);
  dialog.addEventListener("poster-ready", ready, {once:true});
  dialog.addEventListener("motion-ready", ready, {once:true});
  document.addEventListener("DOMContentLoaded", () => document.fonts.ready.then(ready), {once:true});
})();`;

export function HomeIntro() {
  return (
    <>
      <dialog id="home-intro" aria-label="Parisa Nami" dir="ltr" suppressHydrationWarning>
        <Image src="/parisa-nami-logo.png" alt="" width={50} height={50} loading="eager" />
        <span>Parisa Nami</span>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: openIntro }} />
    </>
  );
}
