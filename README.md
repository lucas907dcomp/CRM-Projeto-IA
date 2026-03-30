## NeonCRM (AIOX)

CRM profissional com UI futurística e integração com n8n, desenvolvido sob **padrões AIOX** (ciclo de *stories*, quality gate, e guardrails).

### Estrutura

- `docs/stories/`: **fonte da verdade** do trabalho (stories no template v2)
- `apps/web/`: app Next.js (UI + APIs) e Prisma
- `.aiox-core/`: framework AIOX instalado no projeto

### Fluxo AIOX (rigor)

O ciclo esperado é: **SM cria story → PO valida → Dev implementa → QA faz quality gate**.

Veja a story inicial:
- `docs/stories/CRM-1.1.md`

### Rodar o app

No Windows (PowerShell):

```powershell
cd apps/web
npm install
npx prisma migrate dev
npm run dev
```

Abra `http://localhost:3000`.

### Integração com n8n

**Webhook de entrada (n8n → CRM)**:
- `POST /api/webhooks/n8n`
- Header: `x-n8n-secret: <N8N_WEBHOOK_SECRET>`
- Payload:

```json
{ "event": "deal.created", "data": { "any": "shape" } }
```

Variáveis de ambiente (exemplo):
- `apps/web/.env.example`

