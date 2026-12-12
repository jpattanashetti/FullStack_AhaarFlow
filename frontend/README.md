# AhaarFlow

AhaarFlow connects food donors with local organizations. It uses a React web app, an Express API, and MongoDB Atlas for persistent storage. The web app can also be installed from a supported mobile browser.

## Run locally

1. Create a MongoDB Atlas database user and add the computer running the backend to the Atlas Network Access IP access list. Keep the database connection string private.
2. In `backend/.env`, set `MONGO_URI` to the Atlas connection string and `JWT_SECRET` to a long random secret. The backend also accepts `PORT` (default `5000`).
3. In a terminal, run `cd backend`, `npm install`, then `npm run dev`. Wait for `MongoDB Connected Successfully` before using the site.
4. In another terminal, run `cd frontend`, `npm install`, then `npm run dev`.
5. Open `http://localhost:5175`.

The frontend uses `http://localhost:5000/api` by default in development and `/api` in production. If your API is hosted on Render, set `VITE_API_URL` in Vercel to your Render service URL **including `/api`** (for example, `https://your-service.onrender.com/api`) and redeploy the frontend. Vite embeds this value at build time, so adding it without redeploying will not change the live site.

## Account requirements

- Use a unique email address.
- Passwords need at least 8 characters, an uppercase and lowercase letter, a number, and a symbol.
- Phone numbers need 8 to 15 digits after the selected country code.

## Mobile installation

When hosted over HTTPS, open AhaarFlow in Chrome on Android and use **Install app** or **Add to Home screen**. This makes an installable web app; publishing a native Android listing on Google Play requires a separate Android app package and Play Console release.
