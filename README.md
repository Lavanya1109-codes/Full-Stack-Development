# Full Stack Development – Learning Journal

## Introduction

Full Stack Development is the process of developing both the frontend and backend of a web application. It involves designing user interfaces, developing server-side applications and managing databases.

## Topics Covered

1. Node.js
2. Express.js
3. React.js
4. MongoDB
5. Angular

---

## 1. Node.js

Node.js is an open-source, cross-platform JavaScript runtime environment used to execute JavaScript outside a web browser.

**Features:**
- Asynchronous programming
- Fast execution using the V8 engine
- Event-driven architecture
- Cross-platform support
- Server-side JavaScript execution

**Installation Commands:**

```cmd
node -v
npm -v
```

**Create and execute a Node.js project:**

```cmd
mkdir node-practice
cd node-practice
code .
```

Create a file named `app.js` and write:

```javascript
console.log("Welcome to Node.js!");
```

Execute:

```cmd
node app.js
```

**Result:** Node.js was installed successfully and a JavaScript program was executed.
### Node.js Installation Screenshot

![Node.js Installation](nodejs-installation.png)

---

## 2. Express.js

Express.js is a lightweight web application framework for Node.js used to develop web servers and APIs.

**Features:**
- Fast and lightweight
- Easy routing
- Middleware support
- Handles HTTP requests and responses
- Supports REST API development

**Installation Commands:**

```cmd
mkdir express-practice
cd express-practice
npm init -y
npm install express
code .
```

Create a file named `server.js` and write:

```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send("Welcome to Express.js!");
});

app.listen(3000, () => {
    console.log("Server running at port 3000");
});
```

**Execute the application:**

```cmd
node server.js
```

Open the browser and visit:

`http://localhost:3000`

**Result:** Express.js was installed successfully and a basic web server was created and executed.

---

## 3. React.js

React.js is an open-source JavaScript library used to build interactive and dynamic user interfaces.

**Features:**
- Component-based architecture
- Reusable components
- Virtual DOM
- Fast rendering
- One-way data flow

**Installation Commands:**

```cmd
npm create vite@latest react-practice -- --template react
cd react-practice
npm install
code .
```

**Execute the React application:**

```cmd
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

**Result:** React.js was installed successfully using Vite and a React application was created and executed.

---

## 4. MongoDB

MongoDB is an open-source NoSQL database used to store data in flexible, JSON-like documents.

**Features:**
- Document-oriented database
- Flexible schema
- High scalability
- Supports indexing
- Easy data storage and retrieval

**Installation Steps:**

1. Download MongoDB Community Server from [MongoDB Official Website](https://www.mongodb.com/try/download/community).
2. Install MongoDB using the Windows MSI installer.
3. Download MongoDB Shell from [MongoDB Shell Download](https://www.mongodb.com/try/download/shell).
4. Install MongoDB Compass from [MongoDB Compass Download](https://www.mongodb.com/try/download/compass).

**Verification Commands:**

```cmd
mongod --version
mongosh --version
```

**Connect to MongoDB:**

```cmd
mongosh
```

**Basic MongoDB Commands:**

```javascript
show dbs
use college
db.createCollection("students")
db.students.insertOne({
    name: "Lavanya",
    department: "CSE"
})
db.students.find()
```

**Result:** MongoDB was installed successfully and basic database operations were performed.

---

## 5. Angular

Angular is an open-source frontend web application framework developed by Google. It uses TypeScript to build dynamic web applications.

**Features:**
- Component-based architecture
- TypeScript support
- Two-way data binding
- Dependency injection
- Routing support

**Installation Commands:**

```cmd
npm install -g @angular/cli
```

**Verify Angular installation:**

```cmd
ng version
```

**Create an Angular project:**

```cmd
ng new angular-practice
cd angular-practice
code .
```

**Execute the Angular application:**

```cmd
ng serve --open
```

Open `http://localhost:4200` if it does not open automatically.

**Result:** Angular CLI was installed successfully and an Angular application was created and executed.

### Angular Installation Screenshot

![Angular Installation](Angular-installation-screen.png)

---

## Conclusion

Through this learning journal, I learned the installation, configuration and basic execution of five important full stack development technologies: Node.js, Express.js, React.js, MongoDB and Angular. These technologies help in developing modern, dynamic and database-driven web applications.

## References

1. [Node.js Official Website](https://nodejs.org/)
2. [Express.js Official Website](https://expressjs.com/)
3. [React.js Official Website](https://react.dev/)
4. [MongoDB Official Website](https://www.mongodb.com/)
5. [Angular Official Website](https://angular.dev/)
