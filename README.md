# TaskFlow

Agenda simples em memória (sem banco de dados e sem API). Projeto Final de **Abordagem DevOps e Entregas Contínuas**.

**Stack:** Node.js + Jest · **Entrega:** Netlify · **CI/CD:** GitHub Actions

## Rodar localmente

```bash
npm install
npm run build   # gera a pasta dist/
npm test        # roda os testes com Jest
```

Depois abra `dist/index.html` no navegador.

## Pipeline

- **Pull Request para `main`:** build + testes.
- **Push/merge na `main`:** build + testes + deploy no Netlify.

## Configuração (uma vez só)

1. No Netlify: criar um site vazio (Add new site → Deploy manually) e copiar o **Site ID** (Site configuration → General).
2. No Netlify: gerar um **Personal access token** (User settings → Applications).
3. No GitHub (Settings → Secrets and variables → Actions): criar os secrets `NETLIFY_AUTH_TOKEN` e `NETLIFY_SITE_ID`.
4. No GitHub (Settings → Branches → Add rule para `main`): marcar *Require a pull request before merging* e *Require status checks to pass* com o check `build-test`.
