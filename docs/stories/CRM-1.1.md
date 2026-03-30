# Story 1.1: Fundação do CRM (AIOX) + Integração n8n (MVP)

**Epic:** CRM Core
**Story ID:** 1.1
**Sprint:** 1
**Priority:** 🔴 Critical
**Points:** 8
**Effort:** 6-10 hours
**Status:** 🔄 In Progress
**Type:** 💻 Feature

---

## 🔀 Cross-Story Decisions

| Decision | Source | Impact on This Story |
|----------|--------|----------------------|
| AIOX instalado via `install --quiet` | Setup inicial do projeto | Estrutura AIOX e ciclo de stories vira a “fonte da verdade” |
| Next.js App Router + Prisma (SQLite dev) | Setup inicial do app | APIs e UI devem seguir o stack já criado |

---

## 📋 User Story

**Como** time comercial,
**Quero** gerenciar contatos, empresas e negócios,
**Para** acompanhar o funil e acionar automações via n8n com segurança.

---

## 🎯 Objective

Consolidar a base do CRM em padrão AIOX: UI, dados e integração com n8n, com segurança mínima (validação + rate limit) e documentação operacional para uso profissional.

---

## ✅ Tasks

### Phase 1: Padrão AIOX (1-2h)

- [ ] **1.1** Criar pasta `docs/stories/` e definir primeira story com template v2
- [ ] **1.2** Ajustar `.gitignore` para impedir commit de `.env*`, `.db` e segredos
- [ ] **1.3** Criar `README.md` com instruções de execução + integração n8n

### Phase 2: Segurança e Integração n8n (2-3h)

- [ ] **2.1** Endpoint `POST /api/webhooks/n8n` com:
  - secret header (`x-n8n-secret`)
  - validação de payload (Zod)
  - rate limit básico
- [ ] **2.2** Documentar payloads e exemplos de teste (curl/Postman/n8n)

### Phase 3: Base de dados + APIs (2-4h)

- [ ] **3.1** Prisma schema: `Contact`, `Company`, `Deal` e enum `DealStage`
- [ ] **3.2** Migração inicial (`prisma migrate dev`)
- [ ] **3.3** Criar endpoints CRUD (MVP) para `contacts` e `companies`

---

## 🎯 Acceptance Criteria

```gherkin
GIVEN o CRM rodando localmente
WHEN eu envio POST /api/webhooks/n8n com x-n8n-secret correto e payload válido
THEN recebo 200 com ok=true
AND payload inválido retorna 400
AND segredo inválido retorna 401
AND excesso de requests retorna 429
```

---

## 🤖 CodeRabbit Integration

### Story Type Analysis

| Attribute | Value | Rationale |
|-----------|-------|-----------|
| Type | Feature | Implementa base do produto + integração |
| Complexity | Medium | UI + API + DB + segurança mínima |
| Test Requirements | Unit/Integration/Manual | Zod + endpoints + smoke manual |
| Review Focus | Security/Logic | Webhook signing, rate limit, validações |

### Agent Assignment

| Role | Agent | Responsibility |
|------|-------|----------------|
| Primary | @dev | Implementação UI/API/DB |
| Secondary | @architect | Padrões, estrutura, decisões de arquitetura |
| Review | @qa | Quality gate + checklist de validação |

### Self-Healing Config

```yaml
reviews:
  auto_review:
    enabled: true
    drafts: false
  path_instructions:
    - path: "apps/web/src/app/api/**"
      instructions: "Revisar validação, auth, erros, status codes e rate limiting."
    - path: "apps/web/prisma/**"
      instructions: "Revisar schema, índices e consistência de relações."
    - path: "apps/web/src/app/**"
      instructions: "Revisar acessibilidade, UX, consistência de UI e performance."
chat:
  auto_reply: true
```

### Focus Areas

- [ ] Segurança do webhook (segredo, validação, rate limit)
- [ ] Consistência de schema Prisma (índices, relações)
- [ ] UX base profissional (layout, navegação, legibilidade)

---

## 🔗 Dependencies

**Blocked by:**
- N/A

**Blocks:**
- CRUD completo do CRM (contacts/companies/deals)
- Integração bidirecional com n8n (emitir eventos)

---

## ⚠️ Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Webhook exposto sem auth forte | High | segredo + rate limit + logs + docs de hardening |
| Escopo crescer sem controle | Medium | seguir stories pequenas, validar antes de implementar |

---

## 📋 Definition of Done

- [ ] Story segue template v2
- [ ] Acceptance criteria verificados
- [ ] `npm run lint` e `npm run build` passam
- [ ] `.env*` e `.db` não são commitados
- [ ] Docs de integração n8n atualizadas

---

## 📝 Dev Notes

### Key Files

```
apps/web/
├── prisma/schema.prisma
├── src/app/api/webhooks/n8n/route.ts
├── src/components/AppShell.tsx
└── next.config.ts
docs/stories/
└── CRM-1.1.md
```

### Testing Checklist

#### Manual
- [ ] Rodar `npm run dev` e abrir `/` e `/integracoes/n8n`
- [ ] Testar webhook com segredo correto
- [ ] Testar webhook com segredo incorreto (401)
- [ ] Testar payload inválido (400)

---

## 🧑‍💻 Dev Agent Record

> This section is populated when @dev executes the story.

### Execution Log

| Timestamp | Phase | Action | Result |
|-----------|-------|--------|--------|
| - | - | Awaiting execution | - |

### Implementation Notes

_To be filled during execution._

### Issues Encountered

_None yet - story not started._

---

## 🧪 QA Results

> This section is populated after @qa reviews the implementation.

### Test Execution Summary

| Category | Tests | Passed | Failed | Skipped |
|----------|-------|--------|--------|---------|
| Unit | - | - | - | - |
| Integration | - | - | - | - |
| Manual | - | - | - | - |

### Validation Checklist

| Check | Status | Notes |
|-------|--------|-------|
| Acceptance criteria | ⏳ | |
| DoD items | ⏳ | |
| Edge cases | ⏳ | |
| Documentation | ⏳ | |

### QA Sign-off

- [ ] All acceptance criteria verified
- [ ] Tests passing
- [ ] Documentation complete
- [ ] Ready for release

**QA Agent:** _Awaiting assignment_
**Date:** _Pending_

---

## 📜 Change Log

| Date | Version | Changes | Author |
|------|---------|---------|--------|
| 2026-03-30 | 1.0.0 | Initial story creation | @dev |

---

**Criado por:** @dev (Dev)
**Data:** 2026-03-30
**Atualizado:** 2026-03-30 (scaffold + AIOX rigor baseline)

