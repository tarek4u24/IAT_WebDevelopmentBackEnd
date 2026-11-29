# IAT_WebDevelopment-Back-End-
IAT Assignments in Web Development (Back-End)

Contains the three components assignments, as below:
## Component 1: Front-End Create a home page
### Home Page

Create a home page that displays a list of courses. Each course card should include:

- Course image
- Course title
- Short description
- Estimated completion time (hours)
- Button or link to view course details

### Course Details Page

Create a dedicated details page for each course that includes:

- Course title
- Course image
- Detailed course description
- List of modules or lessons included in the course
- Enrolment button

### Technical Guidelines

- Set up the project using **Create React App**.
- Implement a **mobile-first, fully responsive** design.
- Use **Flexbox** or **CSS Grid** for page layouts.
- Create reusable **React components**.
- Configure routing in **App.js** to navigate between pages.

## Features Implemented

- Responsive course listing page
- Individual course details page
- Dynamic routing using React Router
- Reusable React components
- Mobile-first user interface
- Flexbox/Grid-based layout design

## Tech Stack

- React
- React Router
- JavaScript (ES6+)
- CSS3
- Create React App

## Learning Outcomes

This project demonstrates:

- React component-based architecture
- Client-side routing with React Router
- Responsive web design principles
- Reusable UI development
- Modern CSS layout techniques (Flexbox and Grid)

----
## Component 2: Setup Backend with MongoDB

### Project Initialisation

Set up the back-end application by completing the following tasks:

- Initialise a new Node.js project
- Set up an Express server
- Configure and connect a MongoDB database

### Data Model

Design a course data model with the following fields:

- Title
- Description
- Instructor
- Duration
- Category

### API Endpoints

Implement the following REST API endpoints:

#### Get All Courses

```http
GET /courses
```

Retrieves a list of all available courses.

#### Get Course by ID

```http
GET /courses/:id
```

Retrieves detailed information for a specific course.

#### Create a New Course

```http
POST /courses
```

Creates and stores a new course in the database.

## Features Implemented

- Express.js server configuration
- MongoDB database integration
- Mongoose course schema and model
- RESTful API architecture
- Course management endpoints
- JSON request and response handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## Learning Outcomes

This project demonstrates:

- Back-end application development with Node.js and Express
- Database integration using MongoDB
- Data modelling with Mongoose
- RESTful API design and implementation
- CRUD operation fundamentals
- Server-side application architecture

----
## Component 3: Wire Front-End with Back-End

### React Application

Create a React application that integrates with the back-end API and provides users with access to course information.

### Course Listing Page

Implement a page that displays all available courses retrieved from the back-end API. Each course should present key information and provide navigation to a detailed view.

### Course Details Page

Implement a page that displays detailed information for a selected course, including all relevant course data retrieved from the API.

## Features Implemented

- React application connected to a Node.js/Express API
- Course listing page with data fetched from the backend
- Course details page with dynamic routing
- API integration using HTTP requests
- Client-side navigation using React Router
- Responsive user interface
- Reusable React components
- Dynamic rendering of course data

## API Integration

The application consumes the following endpoints:

### Get All Courses

```http
GET /courses
```

Fetches and displays all available courses.

### Get Course by ID

```http
GET /courses/:id
```

Fetches detailed information for a selected course.

## Tech Stack

- React
- React Router
- Axios / Fetch API
- JavaScript (ES6+)
- Node.js
- Express.js
- MongoDB

## Learning Outcomes

This project demonstrates:

- Front-end and back-end integration
- Consuming REST APIs in React
- Asynchronous data fetching
- Dynamic routing and navigation
- State management with React
- Component-based application architecture
- Building full-stack web applications
