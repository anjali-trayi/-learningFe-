# MarketPulse Surveys — System Architecture (Office Blueprint)

> **2-Repository Architecture**  
> - **Frontend (`-learningFe-`)**: Next.js 15 + TypeScript + Tailwind CSS + Redux Toolkit (`surveySlice`) + Service Layer (`surveyService`)  
> - **Backend (`learningBE`)**: Fastify + TypeScript (`Routes → Controller → Service → DAO + Helper`) + MySQL (`testanjali`)

---

## 1. System Architecture Diagram

```mermaid
flowchart LR
    USER["Market Researcher (Browser)"] --> UI["Next.js Pages (:3000)"]
    UI -->|dispatch| SLICE["Redux Slice (surveySlice.ts)"]
    SLICE -->|calls| SVC["API Service (surveyService.ts)"]
    SVC -->|HTTP JSON| API["Fastify Server (:4000/api)"]
    API --> CTRL["Controller (surveyController.ts)"]
    CTRL --> BSVC["Service (surveyService.ts)"]
    BSVC --> HELPER["Helper (surveyHelper.ts)"]
    BSVC --> DAO["DAO (surveyDao.ts)"]
    DAO -->|SQL| DB[("MySQL (testanjali)")]
```

---

## 2. Frontend Repository (`-learningFe-`)

```text
-learningFe-/
├── package.json
├── tsconfig.json
├── .env.example
└── src/
    ├── types/survey.ts
    ├── services/surveyService.ts
    ├── store/
    │   ├── store.ts
    │   ├── hooks.ts
    │   ├── ReduxProvider.tsx
    │   └── surveySlice.ts
    ├── components/
    │   ├── Navbar.tsx
    │   ├── StatCard.tsx
    │   ├── SurveyStatusBadge.tsx
    │   └── CreateSurveyForm.tsx
    └── app/
        ├── page.tsx
        ├── surveys/page.tsx
        ├── quotas/page.tsx
        └── architecture/page.tsx
```

---

## 3. Backend Repository (`learningBE`)

```text
learningBE/
├── package.json
├── tsconfig.json
├── .env
├── .env.example
├── sql/schema.sql
└── src/
    ├── types.ts
    ├── db.ts
    ├── helpers/surveyHelper.ts
    ├── dao/surveyDao.ts
    ├── services/surveyService.ts
    ├── controllers/surveyController.ts
    ├── routes/surveyRoutes.ts
    └── server.ts
```

---

## 4. Database ER Diagram (MySQL `testanjali`)

```mermaid
erDiagram
    SURVEYS ||--o{ SURVEY_QUOTAS : tracks

    SURVEYS {
        int id PK
        varchar code UK
        varchar title
        varchar client_name
        enum method
        enum status
        int target_responses
        int completed_responses
        int incidence_rate
        date close_date
    }

    SURVEY_QUOTAS {
        int id PK
        varchar survey_code FK
        varchar segment
        int target
        int completed
    }
```
