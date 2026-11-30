# MarketPulse Surveys — Frontend (`-learningFe-`)

Simple, readable **Next.js 15 + TypeScript + Redux Toolkit (Slice + Service)** frontend for Market Research Surveys.
Connects to the **Express + TypeScript** backend repository (`learningBE`).

## Folder Structure

- `src/types/survey.ts`: TypeScript interfaces
- `src/services/surveyService.ts`: API service layer (`fetch` calls to `learningBE`)
- `src/store/surveySlice.ts`: Redux Toolkit slice (`createSlice` + `createAsyncThunk`)
- `src/app/`: Next.js App Router pages (`/`, `/surveys`, `/quotas`, `/architecture`)

## Run Locally

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.
Make sure `learningBE` is running on `http://localhost:4000` (otherwise the frontend automatically shows sample preview data).
