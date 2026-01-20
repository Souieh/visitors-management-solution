# Visitors Management Solution

## Overview

The **Visitors Management Solution** is a comprehensive system designed to streamline the process of managing visitors for organizations. It includes the following components:

1. **API**: A robust backend API that powers the entire solution.
2. **Web Application**: A user-friendly web interface for administrators and staff.
3. **Desktop Application**: A desktop application for on-premises visitor registration and management.

   ![Auth](./docs/auth.png)

   ![menu](docs/menu.png)

   ![New Check-IN](docs/new-checkin.png)

   ![New Visitor](docs/new-visitor.png)

---

## Features

### API

- Built using **Express.js**, **MongoDB**, and **Passport** for authentication.
- Secure and scalable RESTful endpoints.
- Supports authentication and role-based access control.
- Handles visitor registration, check-in, and check-out processes.
- Provides real-time data synchronization between the web and desktop apps.

### Web Application

- Developed using **Vite**, **React**, and **Fluent UI**.
- Admin dashboard for managing visitors and schedules.
- Reporting and analytics for visitor data.
- Role-based access for administrators and staff.
- Responsive design for seamless usage on all devices.

### Desktop Application

- Built with **Electron**, **Vite**, **Fluent UI**, and offline support using **MongoDB**.
- Quick check-in and check-out for visitors at reception.
- Barcode/QR code scanning for efficient visitor management.
- Offline mode support for uninterrupted operations.
- Synchronization with the web app when connected to the internet.

---

## Installation

### API

1. Clone the repository:
   ```bash
   git clone https://github.com/Souieh/visitors-management-solution.git
   ```
2. Navigate to the project directory:
   ```bash
   cd api
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Configure the `.env` file with database and server settings.
5. Start the server:
   ```bash
   npm start
   ```

### Web Application

1. Clone the repository:
   ```bash
   git clone https://github.com/Souieh/visitors-management-solution.git
   ```
2. Navigate to the project directory:
   ```bash
   cd client-vite-electron
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Configure the `.env` file with API URL and other settings.
5. Start the development server:
   ```bash
   npm start
   ```

### Desktop Application

1. Clone the repository:
   ```bash
   git clone https://github.com/Souieh/visitors-management-solution.git
   ```
2. Navigate to the project directory:
   ```bash
   cd desktopApp
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Configure the `.env` file with API settings.
5. Run the application in development mode:
   ```bash
   npm start
   ```
6. For production, build the installer:
   ```bash
   npm run build
   ```

---

## Usage

### API

- The API documentation is available at `/docs` endpoint after starting the server.

### Web Application

- Access the web app on the dev server (for local development).
- Log in with admin credentials to manage visitors and view reports.

### Desktop Application

- Launch the app and use the visitor check-in/check-out feature.
- Use barcode/QR code scanning for faster operations.

---

## License

This project is licensed under the [MIT License](LICENSE).
