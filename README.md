# campuspulse-mvp
# CampusPulse – Smart Event & Club Management Portal

## Team Members

| Name | Roll No. | Scrum Role | Technical Responsibility |
| :--- | :--- | :--- | :--- |
| **[Student 1 Name]** | [Roll No] | Product Owner | Frontend UI (`index.html`, `style.css`) |
| **[Student 2 Name]** | [Roll No] | Scrum Master | Backend Server & REST API (`server.js`) |
| **[Student 3 Name]** | [Roll No] | Developer & QA | API Integration, Testing & GitHub Management |

---

## Project Description
**CampusPulse** is an Agile-built web application designed to centralize college club announcements, workshops, and hackathons into a single portal. Club administrators can publish upcoming events with seat capacities, while students can browse live events and reserve seats with one-click RSVP tracking that automatically prevents overbooking.

---

## Tools & Technologies
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
* **Backend:** Node.js, Express.js (REST API)
* **Version Control & Collaboration:** Git, GitHub
* **Agile Project Management:** Kanban Board (GitHub Projects / Trello)
* **IDE & Runtime:** Visual Studio Code, npm

---

## Branching Strategy
Our team follows a **Feature Branch Workflow** to enable parallel development without breaking production code:
* **`main`**: Stores stable, tested, and demo-ready production releases (Sprint 1 & Sprint 2 increments). Direct commits to `main` are restricted; updates happen via Pull Requests.
* **`feature/*`**: Dedicated branches created from `main` for each user story or task:
  * `feature/frontend-ui` – Event feed layout, form design, and responsive CSS
  * `feature/event-api` – Express server setup and `GET`/`POST` event endpoints
  * `feature/rsvp-booking` – Seat capacity validation and live RSVP counter logic

---

## How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com
   cd campuspulse-mvp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:4000` in your browser.
