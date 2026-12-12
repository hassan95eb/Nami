import Link from "next/link";

export default function HomeRedirect() {
  return (
    <main>
      <meta httpEquiv="refresh" content="0;url=/fa/" />
      <Link href="/fa/">ورود به صفحهٔ اصلی</Link>
    </main>
  );
}
