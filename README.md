# calafdoon1

# Calafdoon — Full-Stack Halal Matrimony & Viral Referral Platform

Madal casri ah oo isugu jirta barxadda guurka xalaasha ah (**Calafdoon Halal Matrimony**) iyo nidaamka suuq-geynta tooska ah ee abaalmarinnada (**Viral Referral & Lucky Draw Campaign**), oo lagu dhisay qaab-dhismeed madax-bannaan (Decoupled Full-Stack Architecture).

---

## 🏗️ Qaab-dhismeedka Mashruuca (Monorepo Architecture)

```
calafdoon/
├── backend/          # Node.js + Express 5 + Prisma ORM + PostgreSQL (Strict MVC)
│   ├── src/
│   │   ├── config/   # Database connection (Prisma Client)
│   │   ├── controllers/ # Request/Response handlers
│   │   ├── models/   # TypeScript DTOs & Interfaces
│   │   ├── routes/   # Express API route endpoints
│   │   ├── services/ # Core business logic & analytics
│   │   └── server.ts # Production Express server
│   ├── prisma/       # PostgreSQL schema & database seed
│   ├── Dockerfile    # Multi-stage production container
│   └── .env.example  # Production environment template
│
└── frontend/         # Next.js 14 + Tailwind CSS + Lucide Icons + i18n
    ├── src/
    │   ├── app/      # App Router (/, /admin, /campaign, /matrimony)
    │   ├── context/  # LanguageContext (🇸🇴 Soomaali & 🇬🇧 English)
    │   ├── lib/      # Bilingual translations dictionary
    │   └── components/ # Reusable UI components & modals
    └── .env.example  # Frontend environment template
```

---

## 🚀 Diyaargarowga Production-ka ee Backend-ka (Production Ready)

Backend-ka waxaa si buuxda loogu diyaariyay production (`backend ugu diyaar production`):
1. **Health Check & Database Ping:** `/health` wuxuu toos u hubiyaa xaaladda server-ka iyo xiriirka PostgreSQL.
2. **Reverse Proxy & Security:** `trust proxy` waa la daaray si uu ugu shaqeeyo Nginx, Cloudflare, AWS, Docker, Render, ama Railway.
3. **CORS Flexibility:** Origin dynamic ah oo u oggolaanaya domain-kaaga frontend ama mobile app.
4. **Graceful Shutdown:** `SIGTERM` iyo `SIGINT` waxay si nabad ah u xirayaan xiriirrada HTTP iyo PostgreSQL.
5. **Prisma Automations:** `postinstall` iyo `build` scripts waxay toos u wadaan `prisma generate && tsc`.
6. **Containerization:** `backend/Dockerfile` multi-stage ah oo diyaar u ah Docker iyo Kubernetes.

### Sida Loo Kiciyo Backend-ka Production-ka:

#### Habka 1: Node.js Toos ah
```bash
cd backend
npm install
npm run build
npm start
```

#### Habka 2: Docker
```bash
cd backend
docker build -t calafdoon-backend .
docker run -d -p 5000:5000 --env-file .env calafdoon-backend
```

---

## 💻 Diyaargarowga Frontend-ka (Next.js 14)

```bash
cd frontend
npm install
npm run build
npm run start -- -p 3001
```

### Astaamaha Muhiimka ah:
- **Bilingual Support (i18n):** Taageero buuxda oo luuqadaha Soomaaliga iyo Ingiriiska ah dhammaan bogagga.
- **Unified Campaign & Timer Hub:** Maamul toos ah oo loogu talagalay Countdown Timer-ka, taariikhda bilowga iyo dhammaadka.
- **Lucky Draw System (1 - 100):** Qof kasta wuxuu haystaa 1 jaanis oo xiran (`Locked`), nidaam hufan oo kala saara dadka guuleystay.
- **Smart Anti-Fraud Referral Tracking:** Nidaamka wuxuu kala saaraa dadka cusub (`unique`) iyo kuwa soo noqday (`repeat`).

---

## 🔐 Xogta Deegaanka (Environment Variables)

Nuqullo tusaale ah ayaa diyaar ah:
- `backend/.env.example`
- `frontend/.env.example`

Kaliya ku koobiyeey `.env`:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

---

## 📄 Xuquuqda (License)
© 2026 Somex & Calafdoon. All Rights Reserved.
