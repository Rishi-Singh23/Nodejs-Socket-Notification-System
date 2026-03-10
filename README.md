# Real-Time Notification System

A simple **Real-Time Notification System** built with **Node.js, Express, Socket.IO, and json-server**.
This project allows an **admin to send notifications** and a **dashboard to receive them instantly** without refreshing the page.

## Features

* Real-time communication using **Socket.IO**
* **Admin panel** to send notifications
* **Live dashboard** to receive notifications
* Notifications stored in **db.json** using **json-server**
* **Logger middleware** to log requests
* Simple **login system with hardcoded credentials**

## Tech Stack

* Node.js
* Express.js
* Socket.IO
* Axios
* json-server
* HTML / JavaScript

## Project Structure

```
realtime-notification-system
│
├── public
│   ├── admin.html
│   ├── dashboard.html
│   └── login.html
│
├── middleware
│   └── logger.js
│
├── db.json
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```
git clone https://github.com/yourusername/realtime-notification-system.git
cd realtime-notification-system
```

Install dependencies:

```
npm install
```

## Run the Project

Start the fake database:

```
npm run json:server
```

Start the Node.js server:

```
npm start
```

## Access the Application

Admin Panel:

```
http://localhost:3000/admin.html
```

Dashboard:

```
http://localhost:3000/dashboard.html
```

Database API:

```
http://localhost:5000/notifications
```

## How It Works

1. Admin sends a notification from the admin panel.
2. The Node.js server receives the message.
3. Axios sends the data to **json-server**.
4. json-server stores the data in **db.json**.
5. Socket.IO broadcasts the notification to all connected dashboards.
6. The dashboard updates instantly.

## Example Notification Data

```
{
  "title": "Server Update",
  "message": "Maintenance at 8 PM",
  "time": "6:30 PM"
}
```

## Future Improvements

* Add proper authentication
* Use a real database like MongoDB
* Add delete/edit notifications
* Improve UI with CSS frameworks

## Author
Rishi Singh

Rishi Singh
