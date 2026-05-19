# SmartSpend

SmartSpend is a full-stack personal finance management platform that helps users track expenses, manage subscriptions, monitor budgets, and detect unnecessary spending through AI-powered financial insights.

---

## Features

### Authentication
- User Signup/Login
- Password encryption using BCrypt
- Multi-user support
- Profile management

### Expense Management
- Add, edit, and delete expenses
- Category-based expense tracking
- Payment method tracking
- Date-based expense history

### Subscription Management
- Add, edit, and delete subscriptions
- Track renewal dates
- Billing cycle management
- Duplicate subscription detection

### Budget Management
- Set monthly budgets
- Edit/Delete budgets
- Monthly budget usage tracking

### Dashboard Analytics
- Total expenses (all time)
- Current month expenses
- Monthly budget usage
- Waste alert summary
- Expense trends graph
- Category-wise spending pie chart
- Recent transactions
- Upcoming renewals

### AI-Powered Waste Detection
Integrated with Flask ML service:

- Spending Spike Detection
- Duplicate Subscription Detection
- Budget-aware High Recurring Cost Detection
- Personalized solution suggestions

### Reports
- Monthly financial report
- Category insights
- CSV export for expenses
- CSV export for subscriptions
- PDF report generation

### User Experience Enhancements
- Toast notifications
- Empty state handling
- Responsive UI
- Pastel green themed interface

---

## Tech Stack

### Frontend
- React
- Vite
- JSX
- CSS
- Recharts

### Backend
- Spring Boot
- Java
- REST APIs
- PostgreSQL

### AI / ML Service
- Python
- Flask

### Libraries & Tools
- BCrypt
- OpenPDF
- Git
- Postman
- Docker

---
##  Screenshots
<img width="1531" height="633" alt="image" src="https://github.com/user-attachments/assets/9c622ede-f0dc-4d6a-8985-79a53d88b81e" />
<img width="1902" height="846" alt="image" src="https://github.com/user-attachments/assets/e0228703-c3a1-4d69-bc99-ce1030144ecf" />
<img width="1690" height="797" alt="image" src="https://github.com/user-attachments/assets/15dd73a4-73e8-4fbd-a405-968cf33ec11b" />
<img width="1708" height="730" alt="image" src="https://github.com/user-attachments/assets/1cfe6083-4c6b-4169-954d-2a5780ffe575" />
<img width="1706" height="692" alt="image" src="https://github.com/user-attachments/assets/ac7b406e-2e3a-414c-89d7-d6a9d7a2200b" />
<img width="1702" height="732" alt="image" src="https://github.com/user-attachments/assets/db76d323-0dbc-4978-83c6-669f46f758ee" />
<img width="1697" height="738" alt="image" src="https://github.com/user-attachments/assets/3efd043d-b710-43c4-a0de-9a4080e5c800" />

## Project Structure
SmartSpend
│
├── frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   └── src
│       ├── components
│       ├── pages
│       ├── assets
│       ├── api.js
│       ├── App.jsx
│       └── App.css
│
├── backend
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/smartspend/backend
│       ├── controller
│       ├── service
│       ├── repository
│       ├── entity
│       ├── dto
│       └── config
│
├── ml-service
│   ├── Dockerfile
│   └── app.py
│
├── docker-compose.yml
└── README.md
## ⚙️ Setup Instructions

### Clone Repository

```bash
git clone <repository-url>
cd SmartSpend
```

---

##  Run with Docker

### Prerequisites

Install:

- Docker Desktop
- Git

Ensure Docker Desktop is running before starting the application.

---

### Build and Run SmartSpend

```bash
docker compose up --build
```

This command automatically:

- Starts PostgreSQL database
- Starts Spring Boot backend
- Starts Flask ML service
- Starts React frontend
- Creates the Docker network for communication

---

### Access Application

Frontend:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:8080
```

Flask ML Service:

```text
http://localhost:5000
```

---

### Useful Docker Commands

Start existing containers:

```bash
docker compose start
```

Stop application:

```bash
docker compose down
```

Stop without removing containers:

```bash
docker compose stop
```

Rebuild after code changes:

```bash
docker compose up --build
```

Check running containers:

```bash
docker ps
```

View logs:

```bash
docker compose logs
```

---

## Database Note

The application uses PostgreSQL inside Docker containers.

Users created before Dockerization in a local PostgreSQL instance will not automatically appear inside the Docker database.

## Future Improvements

- JWT Authentication
- Email notifications
- Advanced ML prediction
- Mobile support
- Cloud deployment

---

