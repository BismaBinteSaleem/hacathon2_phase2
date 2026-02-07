# Frontend Application (Next.js)

This directory contains the Next.js frontend application for the Multi-User Todo Web Application.

## Setup

1.  **Navigate to the frontend directory**:
    ```bash
    cd frontend
    ```
2.  **Install dependencies using pnpm**:
    ```bash
    pnpm install
    ```
3.  **Environment Variables**:
    Create a `.env.local` file in this directory based on `.env.local.example` and configure `NEXT_PUBLIC_API_URL` to point to your backend (e.g., `http://localhost:8000`) and `NEXT_PUBLIC_JWT_SECRET_KEY`.

## Running the Application

```bash
pnpm dev
```
The frontend application will be available at `http://localhost:3000`.

## Further Information

For a complete setup and usage guide, refer to the main `quickstart.md` in the project root.