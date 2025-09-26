# HTTPS Setup Guide for Local Development

This guide provides instructions for setting up HTTPS in your local development environment to enable camera access for the Capaciti Signing System.

## Why HTTPS is Required

Modern browsers require a secure context (HTTPS) for accessing sensitive device features like the camera and microphone. When running the application locally, you have several options:

## Option 1: Use localhost (Simplest)

Browsers consider `localhost` a secure context even without HTTPS. This is the easiest solution:

1. Make sure you're accessing the application via `http://localhost:8080` instead of using an IP address like `http://127.0.0.1:8080`

## Option 2: Use http-server with HTTPS

You can use the http-server npm package with SSL certificates:

1. Install mkcert (a tool to create trusted certificates):
   ```
   # On Windows (with chocolatey)
   choco install mkcert

   # On macOS (with homebrew)
   brew install mkcert
   
   # On Linux
   apt install mkcert
   ```

2. Create a locally-trusted certificate:
   ```
   mkcert -install
   mkcert localhost
   ```

3. Install http-server globally:
   ```
   npm install -g http-server
   ```

4. Start the server with HTTPS:
   ```
   cd capaciti-signing-system/client
   http-server -S -C localhost.pem -K localhost-key.pem
   ```

5. Access your application at `https://localhost:8080`

## Option 3: Configure Chrome for Insecure Origins (Development Only)

For development purposes only, you can configure Chrome to allow camera access on insecure origins:

1. Open Chrome and navigate to: `chrome://flags/#unsafely-treat-insecure-origin-as-secure`
2. Add your local development URL (e.g., `http://127.0.0.1:8080`)
3. Enable the flag and restart Chrome
4. Access your application normally

## Option 4: Use the Development Skip Button

For testing purposes, the application includes a "Skip Camera" button that appears when running in an insecure context. This allows you to bypass the camera check during development.

## Production Deployment

In production, always deploy your application with HTTPS to ensure all features work correctly and securely.
