import { AppShell } from "@/components/AppShell";

export default function Home() {
  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="glass rounded-2xl p-5 md:col-span-2">
          <div className="text-sm font-medium text-white/90">
            Pipeline de vendas
          </div>
          <div className="mt-1 text-xs text-white/60">
            Base pronta para contatos, empresas e negócios (deals).
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Leads", value: "—" },
              { label: "Propostas", value: "—" },
              { label: "Fechados", value: "—" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-xs text-white/60">{kpi.label}</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight text-white/90">
                  {kpi.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="text-sm font-medium text-white/90">n8n</div>
          <div className="mt-1 text-xs text-white/60">
            Receba eventos via webhook e dispare automações a partir do CRM.
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-white/80">
              Próximo passo
            </div>
            <div className="mt-1 text-xs text-white/60">
              Configure o segredo do webhook e teste o endpoint de integração.
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
