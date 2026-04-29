# CC3307 — Engenharia de Software na Prática
## Encontro 6 — DevOps & Infraestrutura

Aplicação React de exemplo usada na aula de DevOps. O objetivo é demonstrar um pipeline completo de deploy contínuo: código no GitHub → build automático → publicação no Amazon S3.

---

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Gerar build de produção

```bash
npm run build
```

Os arquivos estáticos são gerados em `dist/`. Essa pasta é o que vai para o S3.

---

## Pipeline de deploy (GitHub Actions)

O arquivo `.github/workflows/deploy.yml` dispara automaticamente a cada push na branch `main` e executa três etapas:

```
push → main
    │
    ├─ 1. npm ci          (instala dependências)
    ├─ 2. npm run build   (gera dist/)
    └─ 3. aws s3 sync     (faz upload para o bucket)
```

### Secrets necessários

Configure os quatro secrets abaixo em **Settings → Secrets and variables → Actions** no repositório do GitHub:

| Secret | Descrição |
|---|---|
| `AWS_ACCESS_KEY_ID` | ID da chave de acesso IAM |
| `AWS_SECRET_ACCESS_KEY` | Chave secreta IAM |
| `AWS_REGION` | Região do bucket (ex: `us-east-1`) |
| `S3_BUCKET_NAME` | Nome do bucket (só o nome, sem `s3://`) |

### Permissões IAM mínimas

O usuário IAM precisa apenas das seguintes permissões no bucket:

```json
{
  "Effect": "Allow",
  "Action": [
    "s3:PutObject",
    "s3:DeleteObject",
    "s3:ListBucket"
  ],
  "Resource": [
    "arn:aws:s3:::NOME_DO_BUCKET",
    "arn:aws:s3:::NOME_DO_BUCKET/*"
  ]
}
```

---

## Configurar o bucket S3 para hospedagem estática

1. Crie o bucket na região desejada
2. Em **Properties → Static website hosting**, habilite e defina:
   - Index document: `index.html`
   - Error document: `index.html`
3. Em **Permissions → Block public access**, desabilite o bloqueio de acesso público
4. Adicione esta **Bucket policy**:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::NOME_DO_BUCKET/*"
    }
  ]
}
```

A URL pública do site fica em:
```
http://NOME_DO_BUCKET.s3-website-REGIAO.amazonaws.com
```

---

## Estratégia de cache

O workflow usa duas regras de cache diferentes:

| Arquivo | Cache-Control | Motivo |
|---|---|---|
| `assets/*.js`, `assets/*.css` | `max-age=31536000, immutable` | O Vite adiciona hash no nome — nunca mudam |
| `index.html` | `no-cache` | Sempre deve ser a versão mais recente |

---

## Estrutura do projeto

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml   # pipeline de CD
├── src/
│   ├── App.jsx          # componente principal
│   ├── App.css          # estilos
│   └── main.jsx         # entry point
├── index.html
├── vite.config.js
└── package.json
```
