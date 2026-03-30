## NeonCRM (AIOX)

CRM moderno com **UI futurística** e integração com **n8n**, construído com **padrões AIOX** (ciclo de *stories*, quality gate e guardrails).

### Principais funcionalidades (MVP atual)

- **Dashboard e navegação base**: shell profissional com layout “glass/neon”.
- **Modelagem CRM (Prisma)**: `Contact`, `Company`, `Deal` e `DealStage`.
- **Integração n8n (entrada)**: webhook `POST /api/webhooks/n8n` com:
  - **segredo** via header `x-n8n-secret`
  - **validação de payload** (Zod)
  - **rate limit** básico (proteção contra abuso)
- **Página de integração**: `/integracoes/n8n` com instruções operacionais.

### Tecnologias

- **Frontend / Fullstack**: Next.js (App Router) + React + TypeScript
- **UI**: Tailwind CSS
- **Validação**: Zod
- **Banco (dev)**: SQLite
- **ORM / Migrations**: Prisma
- **Padrões de engenharia**: AIOX Core (stories, checklists e workflows)

### Estrutura do repositório

- `docs/stories/`: **fonte da verdade** do trabalho (stories no template v2)
- `apps/web/`: aplicação Next.js (UI + APIs) e Prisma
- `.aiox-core/`: framework AIOX instalado no projeto (padrões, tarefas, validações)

### Fluxo AIOX (rigor)

O ciclo esperado é:

- **SM** cria story → **PO** valida → **Dev** implementa → **QA** executa quality gate

Story inicial:
- `docs/stories/CRM-1.1.md`

### Segurança (baseline)

- **Headers de hardening** via `next.config.ts`
- **Webhook protegido** com segredo + validação + rate limit
- **Segredos fora do Git**: `.env*` e bancos `.db` são ignorados por `.gitignore`

### Como rodar localmente (Windows / PowerShell)

```powershell
cd apps/web
npm install
npx prisma migrate dev
npm run dev
```

Acesse `http://localhost:3000`.

### Integração com n8n

#### Webhook de entrada (n8n → CRM)

- **Endpoint**: `POST /api/webhooks/n8n`
- **Auth**: header `x-n8n-secret: <N8N_WEBHOOK_SECRET>`
- **Payload**:

```json
{ "event": "deal.created", "data": { "any": "shape" } }
```

#### Variáveis de ambiente

Exemplo em:
- `apps/web/.env.example`

Arquivos usados em dev:
- `apps/web/.env` (Prisma / `DATABASE_URL`)
- `apps/web/.env.local` (segredo do webhook e configurações locais)

### Scripts úteis

No diretório `apps/web`:

- `npm run dev`: ambiente de desenvolvimento
- `npm run lint`: lint
- `npm run build`: build de produção
- `npx prisma migrate dev`: aplicar migrações no banco local


