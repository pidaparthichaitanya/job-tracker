# Job Application Tracker

## Description
A full-stack web app to track job applications, their status, and notes. I built it while job hunting for data engineering roles, so I could see where each application stands in one place.

## Features
- Add a job application with company, role, status, link, and notes
- Change the status of an application (Applied, Interview, Offer, Rejected)
- Filter applications by status
- Delete an application, with a confirmation prompt
- Validation on the form and on the server, with clear error messages
- Data saved in MongoDB

## Technologies Used
- MongoDB Atlas with Mongoose
- Node.js and Express.js
- React.js with Vite

## Application Architecture
```
client/   React frontend (UI in src/App.jsx, API calls in src/api/jobs.js)
server/   Express backend (routes, Mongoose model, error handler)
```
Flow: the React form sends a request with fetch, the Express route handles it, Mongoose saves or reads data in MongoDB, and the JSON response updates the React screen.

## Setup and Installation
1. Clone the repository:
   ```
   git clone https://github.com/pidaparthichaitanya/job-tracker.git
   ```
2. Backend:
   ```
   cd job-tracker/server
   npm install
   ```
   Create a file named `.env` in the `server` folder with:
   ```
   MONGO_URI=your-mongodb-connection-string
   PORT=5000
   ```
3. Frontend:
   ```
   cd ../client
   npm install
   ```

## Running the Application
1. In a terminal, run the backend:
   ```
   cd server
   node server.js
   ```
2. In a second terminal, run the frontend:
   ```
   cd client
   npm run dev
   ```
3. Open http://localhost:5173 in your browser.

## API Endpoints
| Method | Path | Purpose |
|---|---|---|
| GET | /api/jobs?status=&search= | List applications |
| POST | /api/jobs | Create an application |
| PUT | /api/jobs/:id | Update an application |
| DELETE | /api/jobs/:id | Delete an application |

## Screenshots
![Application list](Screenshots/list.png)

![Validation error](Screenshots/validation.png)

![Filter by status](Screenshots/filter.png)

## AI Development Experience (Code0)
I used the Code0 VS Code extension during development. Tasks where I used it:
1. **Setting up the Express server and MongoDB connection.** Code0 helped me write the starting code. I checked it by running the server and confirming "Connected to MongoDB".
2. **Creating the Mongoose model.** Code0 suggested the schema. I checked the required fields and the status enum myself.
3. **Writing the validation and error handler.** I tested it by sending a request with no company and confirming the 400 error message.
4. **Building the React form and table.** I tested each action in the browser: add, filter, change status, and delete.
5. **Writing the API helper file.** I tested each request, and fixed a JSX syntax error caused by a pasted line.

## Known Limitations
- No login or user accounts. Anyone with the API link can read or change data.
- The app only lets you change an application's status; other fields can't be edited yet.
- Search is available in the API but not yet in the React screen.
- The database connection string is kept in a local `.env` file, which is not uploaded to GitHub.