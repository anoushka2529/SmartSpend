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

---
##  Screenshots
<img width="1531" height="633" alt="image" src="https://github.com/user-attachments/assets/9c622ede-f0dc-4d6a-8985-79a53d88b81e" />
<img width="1902" height="846" alt="image" src="https://github.com/user-attachments/assets/e0228703-c3a1-4d69-bc99-ce1030144ecf" />
<img width="1690" height="797" alt="image" src="https://github.com/user-attachments/assets/15dd73a4-73e8-4fbd-a405-968cf33ec11b" />
<img width="1708" height="730" alt="image" src="https://github.com/user-attachments/assets/1cfe6083-4c6b-4169-954d-2a5780ffe575" />
<img width="1706" height="692" alt="image" src="https://github.com/user-attachments/assets/ac7b406e-2e3a-414c-89d7-d6a9d7a2200b" />
<img width="1702" height="732" alt="image" src="https://github.com/user-attachments/assets/db76d323-0dbc-4978-83c6-669f46f758ee" />
<img width="1697" height="738" alt="image" src="https://github.com/user-attachments/assets/3efd043d-b710-43c4-a0de-9a4080e5c800" />

##  Project Structure

```text
SmartSpend
│
├── frontend
│ ├── src
│ ├── components
│ ├── pages
│ └── assets
│
├── backend
│ ├── controller
│ ├── service
│ ├── repository
│ ├── entity
│ └── dto
│
├── ml-service
│ └── app.py
│
└── README.md
```

---

## ⚙️ Setup Instructions

### Clone Repository

```bash
git clone <repository-url>
cd SmartSpend
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

Runs on:

```text
http://localhost:8080
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```text
http://localhost:5173
```

---

### ML Service

```bash
cd ml-service

pip install flask
pip install flask-cors

python app.py
```

Runs on:

```text
http://localhost:5000
```

---

## Future Improvements

- JWT Authentication
- Email notifications
- Advanced ML prediction
- Mobile support
- Cloud deployment

---

