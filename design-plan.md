# Tempo - Design Plan

## 1) Overview

**Tempo** is an interview prep helper that generates **personalized, day-by-day study plans** based on: **company**, **days until interview**, **role**, and **interview type(s)** (Data Structures/Algorithms, System Design, Behavioral). The app uses GPT to assemble tasks (e.g., company-relevant LeetCode problems and frequently asked questions) and renders them as daily checklists.

Users can create and manage **multiple plans**, view all their existing plans on the home page, and click into each to view or continue their progress.

---

## 2) Users & Interaction Flow

**User types:**
A candidate preparing for interviews.

**Flow**

1. **Home / Plan List** –
   The user lands on a dashboard showing:

   * An Input Form to create a new plan.
   * A list of all existing plans with company name, role, and progress summary.
   * Each plan card is clickable and leads to its detail view.

2. **Loading** –
   When a new plan is generated, a brief spinner shows “Building your plan…” before rendering.

3. **Plan View** –
   Once generated (or when selected from the home list), the user sees a **day-by-day schedule** with collapsible **Day N** cards.
   Each card lists tasks (LeetCode or common interview questions) with estimated time, difficulty, rationale, and a **checkbox** for completion.

---

## 3) Tech Stack

| Layer                      | Choice                                                                | Purpose                                                             |
| -------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Frontend**               | **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS** | A home page + dynamic routing for each plan |
| **Backend/API**            | **GraphQL API** (`/api/graphql`)    | GPT calls + reading/writing plans from `data.json`          |
| **AI Model**               | **OpenAI GPT-4o-mini** (JSON mode)                                    | Generates structured plans                   |
| **Storage**                | **data.json** (local repo file)                                       | Stores all plans and their completion state                         |    |

---

## 4) Data Storage (data.json in repo)

Tempo’s MVP stores all user plans in `/data/data.json` within the repo.

* **`/data/data.json`** — master file for:

  * **All generated plans**, keyed by a unique `planId` (UUID).
  * **Completion state** per plan (`completed` flags on individual items).

**Example `/data/data.json` schema**

```json
{
  "plans": {
    "PLAN_ID_EXAMPLE": {
      "company": "Google",
      "role": "SWE I",
      "summary": {
        "focus": ["graphs", "dp"],
        "timePerDay": 120,
        "difficultyCurve": "easy→medium→hard"
      },
      "days": [
        {
          "day": 1,
          "theme": "Arrays & Hashing",
          "items": [
            {
              "type": "ds_algo",
              "title": "Two Sum",
              "link": "https://leetcode.com/problems/two-sum/",
              "difficulty": "easy",
              "est_time": 25,
              "rationale": "hash map warm-up",
              "completed": false
            }
          ]
        }
      ],
      "createdAt": "ISO_TIMESTAMP",
      "updatedAt": "ISO_TIMESTAMP"
    }
  }
}
```

---

## 5) Features to Implement

| Feature                   | Description                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Home / PlanList**       | Displays form for new plan creation + list of existing plans with company, role, days, and completion % |
| **InputForm**             | Collects inputs: company, role, days, interview types (checkboxes), optional daily minutes              |
| **Plan Generator (API)**  | `/api/graphql` composes GPT prompt + seed catalogs + company biases and returns structured JSON            |
| **PlanView**              | Summary card (focus topics, time/day, difficulty curve) + collapsible Day cards                         |
| **DayCard**     | Displays each item with type badge, title/link, difficulty, est. time, rationale, and a checkbox        |
| **ProgressBar**           | Aggregates completion % for each plan                                                                   |
| **Save/Load (data.json)** | `/api/save` updates `completed` flags; `/api/plan/:id` loads stored plans                               |
| **Plan Navigation**       | Click a plan card on Home to open full Plan View                                                        |
| **LoadingState**          | Spinner + contextual text while generating                                                              |

---

## 6) Figma Mocks

[Design Mocks on Figma](https://www.figma.com/proto/r3fppeQ6Pm4k45lSshhIKK/Tempo-Site?node-id=0-1&t=5QxVRJFjBVnHvJHi-1)

1. **Frame 1 – Home / PlanList**

   * Header: “Tempo” logo
   * Form: Company, Role, Days, Interview Types + “Generate Plan” button
   * Divider: “Your Plans”
   * Cards for existing plans (company, role, progress bar, “View Plan” button)

![Frame 1 Image](./images/Screen1.png)

2. **Frame 2 – Loading**

   * Center spinner
   * Text: “Building your plan for **{Company} {Role}**…”
   * Subtext: “Sizing tasks for **{Days}** days, **{Types}** focus.”
  
![Frame 2 Image](./images/Screen2.png)

3. **Frame 3 – Plan View**

   * Summary card: Focus topics, Time/day, Difficulty curve
   * Progress bar
   * Collapsible Day cards (`Day 1 … Day N`)
  
![Frame 3 Image](./images/Screen3.png)

