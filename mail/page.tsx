export default function MailPage() {
 const folders = ["Inbox", "Starred", "Sent", "Drafts", "Trash"];
 const emails = [
 {
 from: "welcome@rizetube.com",
 subject: "Welcome to Rizetube Mail",
 preview: "Thanks for trying out Rizetube Mail on your VPS...",
 time: "10:24 AM",
 unread: true,
 },
 {
 from: "support@rizetube.com",
 subject: "Getting started guide",
 preview: "Here are a few tips to help you get set up quickly.",
 time: "Yesterday",
 unread: false,
 },
 {
 from: "no-reply@service.com",
 subject: "Security alert",
 preview: "We noticed a new login to your account.",
 time: "2 days ago",
 unread: false,
 },
 ];

 const selectedEmail = emails[0];

 return (
 <div className="min-h-screen bg-slate-950 text-slate-100 flex">
 {/* Sidebar */}
 <aside className="w-64 border-r border-slate-800 bg-slate-900/70 backdrop-blur">
 <div className="px-4 py-4 border-b border-slate-800">
 <h1 className="text-lg font-bold tracking-tight">
 Rizetube <span className="text-violet-400">Mail</span>
 </h1>
 <p className="text-xs text-slate-400 mt-1">
 Minimal mail dashboard on your Hostinger VPS
 </p>
 </div>
 <div className="p-4">
 <button className="w-full mb-4 rounded-md bg-violet-500 hover:bg-violet-600 text-sm font-medium py-2 transition">
 + Compose
 </button>
 <nav className="space-y-1 text-sm">
 {folders.map((folder) => (
 <button
 key={folder}
 className={`w-full text-left px-3 py-2 rounded-md hover:bg-slate-800 transition ${
 folder === "Inbox"
 ? "bg-slate-800 text-violet-300"
 : "text-slate-300"
 }`}
 >
 {folder}
 </button>
 ))}
 </nav>
 </div>
 </aside>

 {/* Main content */}
 <main className="flex-1 flex flex-col">
 {/* Top bar */}
 <header className="h-14 border-b border-slate-800 flex items-center justify-between px-4 bg-slate-900/60 backdrop-blur">
 <div className="flex items-center gap-2 text-sm text-slate-300">
 <span className="font-medium">Inbox</span>
 <span className="text-xs text-slate-500">
 ({emails.filter((e) => e.unread).length} unread)
 </span>
 </div>
 <div className="flex items-center gap-3 text-xs text-slate-400">
 <span>Rizetube Mail • demo UI only</span>
 </div>
 </header>

 {/* Content area */}
 <div className="flex flex-1 min-h-0">
 {/* Email list */}
 <section className="w-80 border-r border-slate-800 bg-slate-900/40">
 <div className="p-3 border-b border-slate-800">
 <input
 type="text"
 placeholder="Search mail"
 className="w-full rounded-md bg-slate-900/80 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-violet-500"
 />
 </div>
 <ul className="divide-y divide-slate-800 text-xs">
 {emails.map((email, index) => (
 <li
 key={index}
 className={`px-3 py-2.5 cursor-pointer hover:bg-slate-800/80 transition ${
 index === 0 ? "bg-slate-800/70" : ""
 }`}
 >
 <div className="flex justify-between items-center mb-1">
 <span
 className={`font-medium ${
 email.unread ? "text-slate-50" : "text-slate-300"
 }`}
 >
 {email.from}
 </span>
 <span className="text-[10px] text-slate-500">
 {email.time}
 </span>
 </div>
 <div className="text-[11px] text-slate-300 truncate">
 {email.subject}
 </div>
 <div className="text-[10px] text-slate-500 truncate">
 {email.preview}
 </div>
 </li>
 ))}
 </ul>
 </section>

 {/* Email preview */}
 <section className="flex-1 flex flex-col bg-slate-950/60">
 <div className="border-b border-slate-800 px-5 py-3">
 <div className="flex justify-between items-start">
 <div>
 <div className="text-sm font-semibold text-slate-50">
 {selectedEmail.subject}
 </div>
 <div className="mt-1 text-xs text-slate-400">
 From{" "}
 <span className="font-medium text-slate-200">
 {selectedEmail.from}
 </span>
 </div>
 </div>
 <div className="flex gap-2">
 <button className="text-xs px-2 py-1 rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800">
 Reply
 </button>
 <button className="text-xs px-2 py-1 rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800">
 Forward
 </button>
 </div>
 </div>
 </div>
 <div className="flex-1 px-5 py-4 text-xs text-slate-200 leading-relaxed">
 <p className="mb-3">
 This is a demo email inside your <b>Rizetube Mail</b> UI. The
 interface is powered by <b>Next.js</b> and <b>Tailwind CSS</b>.
 </p>
 <p className="mb-3">
 Next steps could be: user accounts, real mail integration, and
 connecting this panel to your main Rizetube app.
 </p>
 <p className="text-slate-400 mt-4">
 For now, this page is static and safe to show publicly.
 </p>
 </div>
 </section>
 </div>
 </main>
 </div>
 );
}
