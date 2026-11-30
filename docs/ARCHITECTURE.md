# MarketPulse Surveys — System Architecture (Office Blueprint)

> **2-Repository Architecture**  
> - **Frontend (`-learningFe-`)**: Next.js 15 + TypeScript + Tailwind CSS + Redux Toolkit (`surveySlice`) + Service Layer (`surveyService`)  
> - **Backend (`learningBE`)**: Express.js + TypeScript REST API + MySQL 8.0

---

## 1. System Architecture Diagram

```mermaid
flowchart LR
    USER["Market Researcher (Browser)"] --> UI["Next.js Pages (:3000)"]
    UI -->|dispatch| SLICE["Redux Slice (src/store/surveySlice.ts)"]
    SLICE -->|calls| SVC["API Service (src/services/surveyService.ts)"]
    SVC -->|HTTP JSON| API["Express Server (:4000/api)"]
    API --> ROUTES["surveyRoutes.ts"]
    ROUTES -->|USE_MYSQL=true| DB[("MySQL 8.0")]
    ROUTES -->|USE_MYSQL=false| MEM["In-Memory Sample Store"]
```

---

## 2. Frontend Repository (`-learningFe-`)

```text
-learningFe-/
├── package.json
├── tsconfig.json
├── .env.example
└── src/
    ├── types/survey.ts              # Plain TypeScript models (Survey, Quota, DashboardData)
    ├── services/surveyService.ts    # HTTP API calls to learningBE
    ├── store/
    │   ├── store.ts                 # Redux store configuration
    │   ├── hooks.ts                 # Typed useAppDispatch & useAppSelector
    │   ├── ReduxProvider.tsx        # Client Provider wrapper
    │   └── surveySlice.ts           # createSlice + createAsyncThunk state management
    ├── components/
    │   ├── Navbar.tsx
    │   └── StatCard.tsx
    └── app/
        ├── page.tsx                 # Dashboard KPIs + Recent Surveys
        ├── surveys/page.tsx         # Create & View Surveys
        ├── quotas/page.tsx          # Demographic Quota Tracker
        └── architecture/page.tsx    # Live Architecture Page
```

---

## 3. Backend Repository (`learningBE`)

```text
learningBE/
├── package.json
├── tsconfig.json
├── .env.example
├── sql/schema.sql                   # MySQL 8.0 tables (surveys, survey_quotas)
└── src/
    ├── types.ts                     # Survey & Quota TypeScript interfaces
    ├── db.ts                        # MySQL pool + in-memory fallback
    ├── data/sampleData.ts           # Initial market research survey data
    ├── routes/surveyRoutes.ts       # /health, /dashboard, /surveys, /quotas
    └── server.ts                    # Express server entry point
```

---

## 4. Database ER Diagram (MySQL 8.0)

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

---

## 5. How Data Flows (Example: Launching a New Survey)

```mermaid
sequenceDiagram
    participant Page as Surveys Page (Next.js)
    participant Slice as surveySlice (Redux Toolkit)
    participant Service as surveyService (fetch)
    participant Server as learningBE (Express)

    Page->>Slice: dispatch(addNewSurvey(form))
    Slice->>Service: surveyService.createSurvey(form)
    Service->>Server: POST /api/surveys
    Server-->>Service: 201 Created (Survey JSON)
    Service-->>Slice: Survey
    Slice-->>Page: Updates Redux state & UI immediately
```
