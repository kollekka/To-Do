# To-Do Application

This is a simple To-Do application built with a MERN-like stack (MongoDB, Express, React, Node.js).

## Project Structure

The repository is divided into two main parts:

-   `frontend/`: Contains the React application.
-   `backend/`: Contains the Node.js and Express server.

## Features

-   Create new tasks with a title and description.
-   View a list of all tasks.
-   Mark tasks as complete or incomplete.
-   Delete tasks.

## Setup and Installation

### Prerequisites

-   [Node.js](https://nodejs.org/) (which includes npm)
-   [MongoDB](https://www.mongodb.com/try/download/community)

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the server:**
    Make sure your MongoDB server is running.
    ```bash
    npm start
    ```
    The backend server will start on `http://localhost:5000`.

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend/To-do
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will open in your browser, usually at `http://localhost:5173`.

## Usage

Once both the backend and frontend servers are running, you can open the frontend URL in your browser to use the application. You can add, delete, and toggle the completion status of your to-do items.