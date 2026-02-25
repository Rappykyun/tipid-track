import { logoutAction } from "@/app/(auth)/actions";
import { BottomNav } from "@/components/bottom-nav";
import { requireSession } from "@/lib/auth/server";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/40 bg-white/60 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4a1a6b] to-[#2d103e] text-sm font-bold tracking-tight text-white shadow-[0_4px_12px_rgba(45,16,62,0.3)]">
              TT
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-wide text-zinc-400">Welcome back</p>
              <h1 className="max-w-[220px] truncate text-sm font-semibold text-zinc-900">{session.storeName}</h1>
            </div>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="min-h-10 rounded-xl border border-zinc-200/80 bg-white/80 px-4 text-sm font-medium text-zinc-600 shadow-sm backdrop-blur transition hover:border-zinc-300 hover:bg-white hover:text-zinc-900"
            >
              Logout
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl space-y-5 px-4 pb-28 pt-6 sm:px-6 lg:px-8">{children}</main>
      <BottomNav />
    </div>
  );
}
