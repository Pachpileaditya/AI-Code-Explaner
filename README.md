# AI Code Explainer

AI Code Explainer is a full-stack web application that analyzes **Python** and **JavaScript** code and generates beginner-friendly explanations using AI. Simply paste your code, select the language, and receive a structured explanation including function breakdowns, logic flow, time and space complexity, optimization suggestions, and potential issues.

![Home Page](./docs/screenshots/home.png)

---

# Features

- AI-powered code explanation
- Supports Python and JavaScript
- Beginner-friendly summaries
- Function and class breakdown
- Step-by-step logic explanation
- Time and space complexity analysis
- Code optimization suggestions
- Potential warnings and best practices
- Monaco code editor with syntax highlighting
- Explanation history
- Search history
- Delete history
- Responsive design
- Dark and light theme

---

# Architecture

```mermaid
flowchart TB
    subgraph Frontend
        UI[React Application]
    end

    subgraph Backend
        API[REST API]
        AI[AI Service]
        STORE[(History Storage)]
    end

    UI -->|POST /api/explain| API
    UI -->|GET /api/history| API
    UI -->|DELETE /api/history/:id| API

    API --> AI
    API --> STORE
```

---

# Project Structure

```
ai-code-explainer/
│
├── frontend/
│
├── server/
│
├── docs/
│
├── docker-compose.yml
│
└── README.md
```

---

# Getting Started

## Clone the Repository

```bash
git clone https://github.com/yourusername/ai-code-explainer.git

cd ai-code-explainer
```

---

## Install Dependencies

### Backend

```bash
cd server

npm install
```

### Frontend

```bash
cd frontend

npm install
```

---

## Configure Environment Variables

Create a `.env` file inside the `server` folder.

```env
GEMINI_API_KEY=your_api_key
PORT=8080
```

---

## Start the Backend

```bash
cd server

npm start
```

Backend runs at:

```
http://localhost:8080
```

---

## Start the Frontend

```bash
cd frontend

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# API Endpoints

## Analyze Code

**POST**

```
/api/explain
```

### Request

```json
{
  "language": "python",
  "code": "def hello():\n    print('Hello')"
}
```

### Response

```json
{
  "id": "uuid",
  "summary": "This function prints Hello.",
  "functions": [
    {
      "name": "hello",
      "purpose": "Prints Hello"
    }
  ],
  "logic": "Defines a function and prints Hello.",
  "complexity": {
    "time": "O(1)",
    "space": "O(1)"
  },
  "optimizedCode": "def hello(): print('Hello')",
  "warnings": []
}
```

---

## Get History

**GET**

```
/api/history
```

Returns all previous explanations.

---

## Delete History

**DELETE**

```
/api/history/{id}
```

Deletes a history entry.

---

# Error Response

```json
{
  "timestamp": "2026-06-29T12:00:00",
  "status": 400,
  "message": "Validation failed",
  "path": "/api/explain"
}
```

---

# Status Codes

| Status | Description |
|---------|-------------|
| 200 | Success |
| 400 | Invalid Request |
| 404 | History Not Found |
| 429 | Rate Limit Exceeded |
| 500 | Internal Server Error |

---

# Future Enhancements

- Support additional programming languages
- Export explanations as PDF
- User authentication
- Shareable explanation links
- Streaming AI responses
- Advanced code analysis
- Improved visualization of code flow

---

# License

This project is licensed under the MIT License.