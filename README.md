# Sweety - Blood Glucose Tracker

## About the Project

Sweety is a blood glucose tracking web application that I built as part of my full-stack development assignment.

Users can create an account, log in, and save their daily glucose readings. They can also edit or delete readings and check their daily and monthly reports.

## What I Built

- Signup and login
- Password hashing using bcrypt
- JWT authentication
- Add, view, edit and delete glucose readings
- Maximum 4 readings per day
- Validation for glucose levels (40–600 mg/dL)
- Daily and monthly reports
- Dashboard to view reading details
- Separate readings for each user

## Technologies I Used

**Frontend:** React.js, CSS, Bootstrap, Axios

**Backend:** Node.js, Express.js

**Database:** PostgreSQL

**Other:** JWT, bcryptjs

## How to Run the Project

### Backend

Clone the repository and open the project folder.

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
cd sweety
cd server
npm install
```

Create a `.env` file inside the server folder and add your database details:

```env
PORT=5000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=sweety_db
DB_PASSWORD=your_password
DB_PORT=5432
JWT_SECRET=your_secret_key
```

Create the `sweety_db` database in PostgreSQL and run the SQL commands from `schema.sql`.

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the localhost link shown in the terminal.

## Demo Login

You can use this account to check the application:

- Email: demo@sweety.com
- Password: demo123

To add demo data, run `npm run seed` inside the server folder.

## Notes

While building this project, I learned how to connect React with an Express backend and PostgreSQL database. I also worked with authentication, API requests, database queries and CRUD operations.

### Future Improvements

If I get more time, I would like to:

- Add charts to show glucose readings over time.
- Improve the mobile layout.
- Add more tests to check application features.

## Author

Komal Yadav