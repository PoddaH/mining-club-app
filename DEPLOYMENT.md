# Deployment Guide: DigitalOcean App Platform

This guide explains how to host your Mining Club Admin Panel and Mobile App (Web Version) on DigitalOcean while continuing to edit the code in Trae IDE.

## Workflow Overview
1.  **Edit** code in Trae IDE.
2.  **Push** changes to a GitHub repository.
3.  **DigitalOcean** automatically detects changes and rebuilds your app.

## Prerequisites
- A [GitHub](https://github.com/) account.
- A [DigitalOcean](https://www.digitalocean.com/) account.
- `git` installed on your computer.

## Step 1: Set up Git Repository

Since you are already in the project folder, you need to initialize a git repository and push it to GitHub.

1.  **Initialize Git** (if not already done):
    ```bash
    git init
    git add .
    git commit -m "Initial setup of Mining Club"
    ```

2.  **Create a Repo on GitHub**:
    - Go to GitHub -> New Repository.
    - Name it `mining-club`.
    - Do **not** initialize with README/gitignore (we have them).

3.  **Push to GitHub**:
    - Copy the commands provided by GitHub (under "…or push an existing repository from the command line").
    - Example:
      ```bash
      git remote add origin https://github.com/YOUR_USERNAME/mining-club.git
      git branch -M main
      git push -u origin main
      ```

## Step 2: Deploy Admin Panel (Web)

1.  Log in to **DigitalOcean**.
2.  Go to **Apps** -> **Create App**.
3.  **Service Provider**: Select **GitHub**.
4.  **Repository**: Select `mining-club`.
5.  **Source Directory**: Select `/admin-panel`.
6.  **Autodetect**: It should detect a **Static Site** or **Web Service**.
    - If asked, choose **Static Site** (cheaper, for frontend only).
7.  **Build Command**: `npm run build`
8.  **Output Directory**: `dist`
9.  **Environment Variables**:
    - Add your Supabase keys here if needed (though for Vite apps, they often need to be prefixed with `VITE_` and built-in, or handled via `.env` files).
    - `VITE_SUPABASE_URL`: `https://jzndhrufcfzqzzyxdpez.supabase.co`
    - `VITE_SUPABASE_ANON_KEY`: (Your Anon Key)
10. Click **Next** and **Create Resources**.

## Step 3: Deploy Mobile App (Web Version)

You can deploy the web version of your React Native app as a separate component in the same DigitalOcean App or a new one.

1.  **Create Resource** (inside the same App) -> **Static Site**.
2.  **Source Directory**: `/mobile-app`.
3.  **Build Command**: `npx expo export -p web`
4.  **Output Directory**: `dist` (Note: Expo Router uses `dist` by default, check `app.json` if different).
5.  **Environment Variables**:
    - `EXPO_PUBLIC_SUPABASE_URL`: `https://jzndhrufcfzqzzyxdpez.supabase.co`
    - `EXPO_PUBLIC_SUPABASE_ANON_KEY`: (Your Anon Key)

## Step 4: Continuous Development

Now, whenever you want to update the app:

1.  Make changes in Trae IDE.
2.  Open the terminal in Trae.
3.  Run:
    ```bash
    git add .
    git commit -m "Update feature X"
    git push
    ```
4.  DigitalOcean will see the push and automatically redeploy your site.

## Troubleshooting "npm not found"
If you see errors locally about `npm` not being found, ensure you have [Node.js](https://nodejs.org/) installed and restarted your computer. You can also use the integrated terminal in Trae to run git commands.
