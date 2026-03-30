"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Dashboard" },
  { href: "/contatos", label: "Contatos" },
  { href: "/empresas", label: "Empresas" },
  { href: "/negocios", label: "Negócios" },
  { href: "/integracoes/n8n", label: "n8n" },
];

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex w-full max-w-6xl gap-6 p-6">
        <aside className="hidden w-60 shrink-0 md:block">
          <div className="glass rounded-2xl p-4">
            <div className="mb-4">
              <div className="text-sm font-medium tracking-wide text-white/90">
                NeonCRM
              </div>
              <div className="text-xs text-white/60">
                Futurístico • n8n-ready
              </div>
            </div>

            <nav className="flex flex-col gap-1">
              {NAV.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cx(
                      "rounded-xl px-3 py-2 text-sm transition",
                      active
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xs font-medium text-white/80">
                Integrações
              </div>
              <div className="mt-1 text-xs text-white/60">
                Eventos por webhook e APIs internas para o n8n.
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="glass mb-6 flex items-center justify-between rounded-2xl px-4 py-3">
            <div>
              <div className="text-sm font-medium text-white/90">
                {NAV.find((n) =>
                  n.href === "/" ? pathname === "/" : pathname.startsWith(n.href),
                )?.label ?? "NeonCRM"}
              </div>
              <div className="text-xs text-white/60">
                Operação profissional • foco em fluxo e velocidade
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70">
                Ambiente: {process.env.NODE_ENV ?? "dev"}
              </span>
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}

