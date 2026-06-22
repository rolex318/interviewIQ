# InterviewIQ 🚀
### AI-Powered Mock Interview Platform

Developed as a capstone project following a **45-day AI Internship** at the **OCAC Training Center (Odisha Computer Application Centre)**. 

**InterviewIQ** is a modern, full-stack MERN web application designed to prepare job seekers for real-world interviews. By integrating OpenRouter AI (GPT-4o-mini), Speech synthesis/recognition, dynamic timing, and a payment-backed credit model, the platform simulates the pressure and evaluation metrics of an actual corporate interview.

---

## 🌟 Key Features

1. **Resume Analysis & Customization (AI-driven)**
   * Upload resume in PDF format.
   * Automatic text parsing using `pdfjs-dist`.
   * OpenRouter AI identifies role, years of experience, projects, and skills to tailor the interview.

2. **Dynamic Question Generation**
   * Configurable modes: **HR (Behavioral)** or **Technical** interview.
   * Generates exactly **5 customized questions** based on candidate details.
   * Progressive difficulty trajectory (Easy ➔ Easy ➔ Medium ➔ Medium ➔ Hard).
   * Generates dynamic time limits per question (60s, 60s, 90s, 90s, 120s).

3. **Interactive Simulation Interface**
   * **Visual AI Avatars:** Choice of interactive Male/Female AI avatars (`male-ai.mp4` / `female-ai.mp4`) that respond visually when speaking.
   * **Text-to-Speech:** AI questions and feedback are read aloud using the Web Speech API (`speechSynthesis`).
   * **Speech-to-Text:** Input answers by speaking via real-time Speech Recognition (`webkitSpeechRecognition`).
   * **Dynamic Timer:** Visual progress indicator enforcing time limits per question. Timeout results in 0 score and automated fallback.

4. **Multi-Metric AI Evaluation & Dashboard**
   * Real-time answer scoring across 3 dimensions: **Confidence**, **Communication**, and **Correctness** (0-10 scale).
   * Interactive analytics charts using **Recharts** showing performance trends over questions.
   * Circular progress bar for overall aggregate scoring.
   * Detailed breakdown showing the questions, user answers, and specific constructive AI feedback.

5. **Downloadable PDF Performance Reports**
   * Instantly generate and download a professional PDF report containing the scores, breakdown, and professional advice using `jsPDF` and `jsPDF-autotable`.

6. **Credit System & Payment Integration**
   * Credit-based access system where each interview costs **50 credits**.
   * Secure payment gateway integration using **Razorpay** to buy Starter Packs or Pro Packs.
   * Signature verification using HMAC-SHA256 on the backend for transaction security.

---

## 🏗️ Architecture & Technology Stack

The application follows a decoupled client-server architecture:

```mermaid
graph TD
    Client[React Frontend] <-->|HTTP / Cookie Auth| Server[Express Backend]
    Server <-->|Mongoose ODM| DB[(MongoDB Database)]
    Server <-->|API Calls| OpenRouter[OpenRouter AI - GPT-4o-mini]
    Server <-->|API Verification| Razorpay[Razorpay Payment Gateway]
    Client -.->|Speech Recognition| SpeechAPI[Web Speech Recognition API]
```

### Frontend (client)
* **React 19** & **Vite** — Fast, modern component structure.
* **Redux Toolkit** — Centralized user authentication state and credit management.
* **Tailwind CSS v4** & **Motion** — Sleek, responsive, and animated UI design.
* **Recharts** & **React Circular Progressbar** — Interactive statistics and scoring components.
* **jsPDF** & **jsPDF-autotable** — Clientside PDF generation for offline access.

### Backend (server)
* **Node.js** & **Express** — High-performance REST API.
* **MongoDB** & **Mongoose** — Schematized user, payment, and interview models.
* **Multer** — Middleware for secure resume uploads.
* **pdfjs-dist** — Document parser to extract clean text from resumes.
* **Razorpay Node SDK** — Payment order creation and webhook/signature validation.
* **JSON Web Tokens (JWT)** & **Cookie-Parser** — Secure cookie-based authentication.

---

## 🛠️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **MongoDB** instance (Local or Atlas)
* **Razorpay** test credentials
* **OpenRouter** API Key

### 1. Clone the repository
```bash
git clone <repository-url>
cd interviewIQ
```

### 2. Configure Backend
Navigate to the `server` directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_uri
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the development server:
```bash
npm run dev
```
The server will run on `http://localhost:8000`.

### 3. Configure Frontend
Navigate to the `client` directory and install dependencies:
```bash
cd ../client
npm install
```

Create a `.env` file in the `client` folder:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the development server:
```bash
npm run dev
```
The frontend will run on `http://localhost:5173`.

---

## 💡 Usage Flow

1. **Sign In:** Use Google Authentication (powered by Firebase in the client and verified on the server) to register.
2. **Buy Credits (Optional):** Visit the **Pricing** tab to top up credits using Razorpay sandbox.
3. **Configure & Upload:** Go to the setup page, input the target role, experience level, choose the mode, and upload your resume PDF to let the AI pre-fill your skills and projects.
4. **Conduct Interview:** Answer the questions verbally (or type them) under the ticking countdown clock.
5. **Get Report:** Review your scores in real-time, view graphs, and export the PDF report.

---

## 🎓 Internship Project Credit
* **Institution:** OCAC Training Center (Odisha Computer Application Centre)
* **Program:** 45-day AI Internship
* **Project Developers:** Designed and built as the final project submission.
