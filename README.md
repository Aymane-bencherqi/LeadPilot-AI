# LeadPilot AI 🚀

LeadPilot is a next-generation AI-powered sales platform built for freelancers and boutique agencies. It transforms the cold outreach process from guessing to knowing, by acting not just as a data analyzer, but as a **Senior Sales Consultant**. 

Unlike standard lead scraping tools, LeadPilot finds businesses in need of your specific services, analyzes their digital footprint, and builds a **Client Winning Blueprint**—a personalized, step-by-step roadmap to win the deal.

## 🌟 The "Adaptive Consultant" Philosophy
LeadPilot doesn't just hand you raw data. It analyzes a target business, cross-references it with your **Business Profile** (your services, budget, experience level), and outputs a highly strategic execution plan:

1. **Reality Check**: Tells you if the prospect is actually worth your time, providing realistic alternatives if the target is out of your league.
2. **Readiness Audit**: A strict checklist of assets you must prepare (Demos, Portfolios, Pricing Sheets) before you even send the first message, graded by importance and time-to-create.
3. **Mission Mode**: A checklist-driven "Win This Client" roadmap infused with psychological principles for every action.
4. **Decision Trees**: Deep branching logic predicting the most likely responses from the prospect (e.g., *if they ask for pricing*, *if they ignore you*) and giving you the exact tactical counter.

## 🤖 The "Train Me" Roleplay Simulator
The flagship premium feature of LeadPilot is the interactive **Roleplay Simulator**.
Before you send a real email or make a cold call, you can practice your pitch.

- **Live Simulation**: Chat with an AI that adopts the specific persona, industry, and skepticism of the business owner you are targeting.
- **Consultant Feedback**: End the simulation and receive a harsh but constructive grade on your Confidence, Listening, Positioning, Credibility, and Objection Handling, complete with specific coaching corrections.

## 🛠️ Technology Stack
- **Frontend**: React (Vite), TypeScript, TailwindCSS, Framer Motion, Lucide Icons
- **Backend**: Spring Boot (Java 21), Spring Data JPA, H2 Database (local development)
- **AI Integration**: OpenRouter API (utilizing `google/gemini-2.5-flash` for high-speed, advanced reasoning)
- **Data Integration**: SerpAPI (for Google Maps and local business search scraping)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Java 21+
- Maven
- An OpenRouter API Key
- A SerpAPI Key

### Backend Setup
1. Navigate to the `backend` directory.
2. Update `src/main/resources/application.yml` with your API keys:
   ```yaml
   openrouter:
     api-key: YOUR_OPENROUTER_API_KEY
   serpapi:
     api-key: YOUR_SERPAPI_KEY
   ```
3. Run the backend:
   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and go to `http://localhost:5173`.

## 📈 Roadmap & Future Features
- **LeadPilot Intelligence Network**: A global anonymous database that tracks the outcome of real sales pitches to make the AI's recommendations statistically proven.
- **Automated Outreach**: Direct integration with Gmail and LinkedIn to send the highly personalized AI-generated pitches automatically.
- **CRM Integration**: Export generated opportunities directly to HubSpot or Salesforce.

## 📝 License
This project is for demonstration and personal use. All rights reserved.
