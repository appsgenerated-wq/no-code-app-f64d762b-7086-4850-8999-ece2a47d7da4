# FoodApp - A Manifest-Powered Recipe Sharing App

This is a full-stack recipe sharing application built with React for the frontend and Manifest for the backend. It allows users to sign up, log in, and share their favorite recipes with others.

## Features

- **User Authentication**: Secure user sign-up and login powered by Manifest's `authenticable` feature.
- **Recipe CRUD**: Authenticated users can create, read, update, and delete their own recipes.
- **Public Recipe Feed**: All recipes are publicly viewable on the dashboard.
- **Image Uploads**: Users can upload a photo for each recipe.
- **Ownership Policies**: Backend policies ensure users can only modify their own content.
- **Auto-generated Admin Panel**: A complete admin dashboard is available at `/admin` for managing users and recipes.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Manifest
- **SDK**: `@mnfst/sdk` for all frontend-backend communication

## Getting Started

### Prerequisites

- Node.js and npm
- A running Manifest backend instance

### Setup

1.  **Clone the repository**

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the root of the project and add your Manifest backend URL and App ID:
    ```
    VITE_BACKEND_URL=your-manifest-backend-url
    VITE_APP_ID=your-manifest-app-id
    ```

4.  **Run the application**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Default Credentials

- **Demo User**: `user@manifest.build` / `password`
- **Admin User**: `admin@manifest.build` / `admin` (Access via the Admin Panel)
