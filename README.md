# ТаксоПарк Бишкек 🚕

## Локалдуу иштетүү

```bash
cd taxopark
npm install
npm run dev
```
http://localhost:5173

---

## Vercel Deploy + AI (БЕКЕР, картасыз!)

### 1. Groq API ачкычын алуу (2 мүнөт, БЕКЕР)

1. **console.groq.com** → Google менен кирүү
2. **API Keys** → **"Create API Key"**
3. `gsk_...` ачкычты көчүрүңүз

### 2. GitHub'га жүктөө

```bash
git init && git add . && git commit -m "taxopark"
git remote add origin https://github.com/СИЗИН/repo.git
git push -u origin main
```

### 3. Vercel'ге Deploy

- vercel.com → "New Project" → GitHub repo
- Framework: Vite

### 4. Environment Variable кошуу

Vercel → Settings → Environment Variables:

| Name | Value |
|------|-------|
| `GROQ_API_KEY` | `gsk_xxxxxxxxxxxxxxxx` |

→ **Redeploy** → AI иштейт! 🤖

---

## Файлдар

```
taxopark/
├── api/chat.js          ← AI backend (Groq)
├── src/pages/           ← 9 экран
├── src/components/      ← BottomNav, Toast
├── src/data/constants.js
└── vercel.json
```
