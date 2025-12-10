# AI Integration Plan for Sungat

## 🎯 Objective

To leverage Artificial Intelligence to enhance the user experience, streamline profile creation, and improve matchmaking between talents, locations, and production houses.

## 🧠 Proposed AI Features

### 1. AI-Powered Profile Assistant (Immediate Priority)

**Goal:** Remove the friction of writing professional bios and descriptions.

- **Feature:** "Magic Rewrite" button for Bios.
- **Functionality:** Takes a few bullet points (e.g., "actor, 5 years exp, good at drama") and expands it into a professional paragraph.
- **Tech Stack:** OpenAI API (GPT-4o-mini) or Google Gemini API.
- **Benefit:** Higher quality profiles and standard formatting.

### 2. Smart Image Tagging & Analysis

**Goal:** Make visual portfolios searchable without manual tagging.

- **Feature:** Auto-tagging images upon upload.
- **Functionality:** When a location uploads a photo, AI detects "High Ceiling", "Natural Light", "Modern Furniture" and adds them as tags.
- **Tech Stack:** Vision API (Google Cloud Vision or OpenAI Vision).
- **Benefit:** drastically improved search/filtering.

### 3. Semantic Search & Matchmaking

**Goal:** Allow users to search by intent rather than just keywords.

- **Feature:** "Find me a moody warehouse for a music video."
- **Functionality:** Uses Vector Embeddings (Supabase pgvector) to match query intent with profile descriptions and attributes.
- **Benefit:** Better discovery of relevant talents/locations.

### 4. AI Rate Calculator

**Goal:** Help talents price themselves competitively.

- **Feature:** Dynamic Rate Suggestion.
- **Functionality:** Analyzes similar profiles (experience, location, skills) to suggest a competitive daily rate range.
- **Benefit:** Market standardization and guidance for new users.

---

## 🛠 Implementation Roadmap

### Phase 1: Foundation & Text Generation (Current Focus)

- [ ] Set up AI Service Layer (`src/lib/ai.ts`).
- [ ] Implement "Enhance Bio" button in `TalentProfileEditor`.
- [ ] Implement "Enhance Description" for Locations/Productions.
- [ ] **Requirement:** Obtain API Key (OpenAI/Gemini).

### Phase 2: Visual Intelligence

- [ ] Integrate Image Analysis on upload.
- [ ] Auto-generate alt text for accessibility.

### Phase 3: Smart Search

- [ ] Enable `pgvector` on Supabase.
- [ ] Create embeddings for all profiles.
- [ ] Build semantic search bar.

---

## 💻 Tech Architecture

### Frontend (React)

- **UI Components:** `AIBioGenerator`, `SmartSearchInput`.
- **State Management:** Handle loading/streaming states.

### Backend/Service

- **Edge Functions:** We should run AI calls via Supabase Edge Functions to protect API keys.
- **Client-Side (Dev only):** Can call APIs directly for testing if keys are safe (not recommended for production).

## 🔒 Privacy & Security

- AI processing shouldn't store PII (Personally Identifiable Information) for training without consent.
- User data sent to LLMs should be anonymized where possible.
