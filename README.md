# 🤖 AI-Powered Personalized Homepage (MERN Stack)

This project is a **MERN Stack application** where the **homepage content is dynamically personalized using AI**.

The system takes **user cart and wishlist data**, sends it to an **LLM**, and the LLM generates a **structured JSON intent**.  
Based on this intent, the backend fetches and shows **relevant products** on the user’s homepage.

---

## 🎯 Project Objective

The goal of this project is to demonstrate:

- How **AI can be used for personalization**
- How **LLM-generated intent** can drive backend logic
- How to integrate **AI decision-making** into a real MERN stack workflow
- A practical alternative to rule-based recommendations

This is a **real-world use case**, not a demo chatbot.

---

## 🧠 Core Idea (Simple Explanation)

Instead of hardcoding rules like:  
“If user has item X, show item Y”

This project follows this flow:

1. Collects **user behavior data** (cart + wishlist)
2. Sends this data to an **LLM**
3. LLM understands user intent and returns a **JSON response**
4. Backend reads that JSON
5. Products are fetched based on **AI intent**
6. Personalized products are shown on the homepage

---

## 🔄 High-Level Flow

1. User opens homepage  
2. Backend fetches:
   - Cart data  
   - Wishlist data  
3. This data is sent to the LLM  
4. LLM generates a **JSON intent**  
5. Backend parses the intent  
6. MongoDB query is built dynamically  
7. Matching products are returned to frontend  
8. Homepage updates with personalized results  

---

## 🧾 Example AI Intent (JSON)

```json
{
  "categories": ["electronics", "fashion"],
  "tags": ["wireless", "budget", "daily-use"],
  "priceRange": {
    "min": 500,
    "max": 3000
  }
}

```
## 🛠 Tech Stack

### Frontend
- React.js
- Axios
- Dynamic homepage rendering

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- AI Agent logic (LLM integration)

### AI
- OpenAI API
- Prompt-based intent generation
- JSON-only structured responses

---

## 🧠 AI’s Role in This Project

The AI **does not fetch products directly**.

Its responsibilities are limited to:
- Understanding user behavior
- Generating a **clean, structured intent**
- Avoiding direct business logic execution

All **final control remains in the backend**, which is important for security and consistency.

---

## 🧩 Backend Responsibilities

- Validate AI response
- Parse JSON intent safely
- Build MongoDB queries using:
  - Categories
  - Tags
  - Price range
- Fetch matching products
- Send response to frontend

---

## 🔐 Why JSON Intent? (Important Interview Point)

Using JSON intent ensures:
- No direct AI control over database
- Predictable backend behavior
- Easy debugging
- Safe AI integration
- Clear separation of concerns

This approach is **production-friendly**.

---

## 📌 Key Features

- AI-based homepage personalization
- Uses real user data (cart & wishlist)
- Dynamic product filtering
- Clean AI → Backend → DB flow
- MERN stack implementation
- Scalable recommendation logic

---

## 🚧 Current Scope / Limitations

- Rule-less (AI-driven) recommendations
- Homepage personalization only
- No explicit admin dashboard logic
- AI output quality depends on prompt design

These are intentional design choices.

---

## 🚀 Possible Enhancements

- Add user click tracking
- Improve prompt with user history
- Cache AI intents
- Add fallback logic if AI fails
- A/B testing of recommendations
