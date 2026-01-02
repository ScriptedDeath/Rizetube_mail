mport Link from "next/link";

export default function HomePage() {
 return (
 <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
 <header className="border-b border-slate-800">
 <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-4">
 <div className="flex items-center gap-2">
 <div className="h-7 w-7 rounded-md bg-violet-500 flex items-center justify-center text-xs font-bold">
 R
 </div>
 <span className="font-semibold tracking-tight">Rizetube</span>
 </div>
 <nav className="flex items-center gap-4 text-sm text-slate-300">
 <Link href="/mail" className="hover:text-violet-300">
 Mail
 </Link>
 <a
 href="#features"
 className="hover:text-violet-300 hidden sm:inline-block"
 >
 Features
 </a>
 </nav>
 </div>
 </header>

 <main className="flex-1">
 <section className="border-b border-slate-800">
 <div className="max-w-5xl mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
 <div>
 <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
 A simple, focused{" "}
 <span className="text-violet-400">mail dashboard</span> for
 Rizetube.
 </h1>
 <p className="text-slate-300 text-sm md:text-base mb-6">
 Rizetube Mail is a minimal web interface running on your own
 Hostinger VPS. Built with Next.js and Tailwind CSS, it's
 designed to be fast, private, and fully under your control.
 </p>
 <div className="flex flex-wrap gap-3 text-sm">
 <Link
 href="/mail"
 className="inline-flex items-center rounded-md bg-violet-500 hover:bg-violet-600 px-4 py-2 font-medium transition"
 >
 Open Mail Dashboard
 </Link>
 <a
 href="#features"
 className="inline-flex items-center rounded-md border border-slate-700 px-4 py-2 text-slate-200 hover:bg-slate-900"
 >
 View Features
 </a>
 </div>
 </div>
 <div className="hidden md:block">
 <div className="rounded-xl border border-slate-800 bg-slate-900/40 shadow-lg p-4 text-xs text-slate-300">
 <div className="flex items-center justify-between mb-3">
 <span className="font-medium text-slate-100">
 Rizetube Mail preview
 </span>
 <span className="text-[10px] text-slate-500">
 Demo UI only
 </span>
 </div>
 <div className="h-40 rounded-md bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center text-slate-400">
 Inbox UI lives at <code className="text-violet-300">/mail</code>
 </div>
 </div>
 </div>
 </div>
 </section>

 <section id="features" className="border-b border-slate-800">
 <div className="max-w-5xl mx-auto px-4 py-12">
 <h2 className="text-xl font-semibold mb-4">What's included</h2>
 <div className="grid gap-4 md:grid-cols-3 text-sm text-slate-300">
 <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
 <h3 className="font-medium mb-1">Next.js + Tailwind</h3>
 <p>
 Modern React stack running on your VPS, ready to extend with
 APIs, auth, and real mail.
 </p>
 </div>
 <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
 <h3 className="font-medium mb-1">Mail dashboard</h3>
 <p>
 Sidebar, inbox list, and email preview page at{" "}
 <code>/mail</code>, built to be customized.
 </p>
 </div>
 <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
 <h3 className="font-medium mb-1">Self‑hosted</h3>
 <p>
 Runs entirely on your own Hostinger VPS, so you control the
 stack and the data.
 </p>
 </div>
 </div>
 </div>
 </section>
 </main>

 <footer className="border-t border-slate-800">
 <div className="max-w-5xl mx-auto px-4 py-4 text-xs text-slate-500 flex justify-between">
 <span>© {new Date().getFullYear()} Rizetube</span>
 <span>Rizetube Mail demo interface</span>
 </div>
 </footer>
 </div>
 );
}
