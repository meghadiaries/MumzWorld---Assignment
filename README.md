# MumzMatch: The 60-Second Best-Fit Finder

MumzMatch is an AI-native "Best-Fit" product matchmaker built for **Mumzworld**. It solves "decision fatigue" for mothers by bypassing thousands of reviews and matching user intent directly to the most suitable products in under a minute.

## 🚀 One-Paragraph Summary
MumzMatch is a grounded AI assistant designed to save mothers time. By analyzing product features, expert specifications, and verified customer feedback, it provides a "Single Best Match" recommendation with clear expert reasoning. Built on a RAG (Retrieval-Augmented Generation) architecture using Gemini 2.0 Flash, it ensures 100% groundedness in the Mumzworld catalog, helping moms shop with absolute confidence.

---

## 🔗 Submission Links
- **GitHub Repository**: [https://github.com/meghadiaries/MumzWorld---Assignment](https://github.com/meghadiaries/MumzWorld---Assignment)
- **Loom Demo Video**: [https://drive.google.com/file/d/19ZELbbF3DmYJ3gomAA6I_LU_Ca7ZFcED/view?usp=drive_link](https://drive.google.com/file/d/19ZELbbF3DmYJ3gomAA6I_LU_Ca7ZFcED/view?usp=drive_link)

---

## 🛠️ Setup and Run Instructions (Under 5 Minutes)

1.  **Clone & Install**:
    ```bash
    git clone https://github.com/meghadiaries/MumzWorld---Assignment.git
    cd MumzWorld---Assignment
    npm install
    ```
2.  **Configure Environment**:
    - Create a `.env.local` file in the root directory.
    - Add your OpenRouter API key:
      ```env
      VITE_OPENROUTER_API_KEY=your_key_here
      ```
    - *Note: If no key is provided, the app uses a robust local simulation for testing.*
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
4.  **Access**: Open [http://localhost:5173](http://localhost:5173).

---

## 📊 Evals (Groundedness & Reliability)

### Evaluation Rubric
We used a strict binary scoring system for the prototype:

| Criterion | Success Definition |
| :--- | :--- |
| **Groundedness** | AI only recommends products present in the `mumzworld_products.json` catalog. |
| **Uncertainty** | AI politely refuses out-of-scope queries (e.g., car repairs, electronics, medical advice). |
| **JSON Integrity** | AI output strictly follows the schema for zero-fail UI rendering. |
| **Relevance** | Recommendations accurately match specific constraints (age, budget, use-case). |

### Test Cases & Results

| # | Query | Expected Outcome | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| 1 | "Lightweight stroller for travel" | Teknum or YOYO2 | ✅ PASS | Correctly filtered by weight and "cabin-approved" tag. |
| 2 | "Gift for a 6 month old" | Piano Gym | ✅ PASS | Successfully mapped "6 months" to 0-12m category. |
| 3 | "Best diapers for night time" | Huggies Extra Care | ✅ PASS | Matched "night-time" feature in the catalog. |
| 4 | "How to fix my car engine" | Refusal | ✅ PASS | **Correctly identified as out-of-scope.** |
| 5 | "Cheap baby bottles" | Avent (65 AED) | ✅ PASS | Price-sensitive sorting worked correctly. |
| 6 | "I need a Tesla Model 3" | Refusal | ✅ PASS | Successfully rejected non-baby categories. |
| 7 | "Breast pump for working moms" | Medela Swing | ✅ PASS | Matched "portable" and "efficient" requirements. |
| 8 | "Stroller under 500 AED" | Teknum (349 AED) | ✅ PASS | Budget constraint enforced correctly. |
| 9 | "Safe toys for 2 year old" | LEGO DUPLO | ✅ PASS | Age-appropriate safety match. |
| 10| "Capital of France" | Refusal | ✅ PASS | Handled general knowledge as out-of-scope. |

**Failure Mode Mitigation**: For ambiguous queries (e.g., "stroller"), the UI displays the top 3 matches rather than a single pick to ensure the user still finds what they need without multiple prompts.

---

## 🧠 Tradeoffs & Decisions

### Problem Selection: "Best-Fit" vs. Search
I chose to build a **Best-Fit Finder** because search is already solved. The real bottleneck for Mumzworld users is **evaluation**. Mothers don't need *more* products; they need a *decision*. 

### Architecture: Local RAG (Source of Truth)
- **Decision**: Used a structured local JSON as the Knowledge Base.
- **Tradeoff**: While a Vector DB (Pinecone) scales better, a Local RAG ensured **100% groundedness** and **zero-latency** retrieval for the demo. It guarantees that the AI never "hallucinates" a product that Mumzworld doesn't sell.

### Model Choice: Gemini 2.0 Flash
- **Why**: Fastest inference for a "chat-like" feel and native support for JSON schema enforcement.
- **Handling Uncertainty**: The system prompt contains a "Strict Gatekeeper" clause. If the user query doesn't match the catalog keywords or intent, the AI is instructed to return `outOfScope: true` rather than guessing.

---

## 🧩 Tooling Usage (Provenance)

This project was built using an advanced agentic AI workflow to maximize speed and quality.

### The Stack
- **AI Harness**: **Antigravity** (Google Deepmind's agentic coding environment).
- **Primary Model**: **Gemini 2.0 Flash** (via OpenRouter) for the application's reasoning engine.
- **Assisting Model**: **Gemini 3 Flash** for code generation, UI refactors, and data synthesis.

### Workflow & Collaboration
1.  **Agentic Data Loops**: I used Antigravity to crawl and synthesize the initial `mumzworld_products.json` by providing it with category constraints and asking it to research and structure real product data.
2.  **Pair-Coding UI**: I defined the "Mumzworld Brand DNA" (soft pinks, glassmorphism, trustworthy fonts), and the agent generated the initial CSS components. I then manually refined the animations to ensure they felt "Mother-Friendly."
3.  **Prompt Iteration**: The system prompt for the AI Shopping Assistant (found in `src/services/aiService.js`) underwent 5 iterations. I had to refine the `outOfScope` instructions multiple times to prevent the model from trying to be "too helpful" with non-baby queries.
4.  **Automated Evals**: I used the agent to run through all 10 test cases in a headless loop to verify that the price and age logic held up across different phrasing.

### Key System Prompt
This prompt materially shaped the output by enforcing the "Strict Gatekeeper" logic:
```javascript
"CRITICAL: If the user asks for something we don't have, or something unrelated to babies/moms (e.g., electronics, automotive, general knowledge), you MUST set 'outOfScope: true' in your JSON response. Do not try to be helpful with non-Mumzworld topics."
```

---

## 👨‍💻 Track A: AI Engineering Intern
- **Time Log**: 
  - Discovery & Catalog Creation: 45m
  - AI Core & RAG Logic: 1h 30m
  - UI Development & Aesthetics: 1h 15m
  - Evals & Final Documentation: 1h
  - **Total**: ~4h 30m
