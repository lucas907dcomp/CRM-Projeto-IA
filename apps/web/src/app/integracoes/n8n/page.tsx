import { AppShell } from "@/components/AppShell";

export default function N8nPage() {
  return (
    <AppShell>
      <div className="glass rounded-2xl p-5">
        <div className="text-sm font-medium text-white/90">
          Integração com n8n
        </div>
        <div className="mt-1 text-xs text-white/60">
          Endpoint de entrada para workflows do n8n e (opcional) webhook de saída
          para automações acionadas pelo CRM.
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-white/80">
              Webhook (entrada)
            </div>
            <div className="mt-2 text-xs text-white/70">
              <span className="text-white/60">POST</span>{" "}
              <code className="rounded bg-black/30 px-1 py-0.5">
                /api/webhooks/n8n
              </code>
            </div>
            <div className="mt-2 text-xs text-white/60">
              Envie o header{" "}
              <code className="rounded bg-black/30 px-1 py-0.5">
                x-n8n-secret
              </code>{" "}
              igual ao valor de{" "}
              <code className="rounded bg-black/30 px-1 py-0.5">
                N8N_WEBHOOK_SECRET
              </code>{" "}
              no arquivo <code>.env.local</code>.
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-white/80">
              Webhook (saída)
            </div>
            <div className="mt-2 text-xs text-white/60">
              Defina{" "}
              <code className="rounded bg-black/30 px-1 py-0.5">
                N8N_OUTBOUND_WEBHOOK_URL
              </code>{" "}
              para o CRM emitir eventos (ex.: “deal.created”, “contact.updated”).
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

