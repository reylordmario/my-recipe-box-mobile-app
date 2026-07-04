# My Recipe Box — Backend Setup Guide

A complete, beginner-friendly, copy-paste guide to running the **Node.js + Express + MySQL + Prisma** backend for your recipe app on Windows.

> **You don't need to understand everything at once.** Follow the numbered steps top to bottom. Every command can be pasted straight into **PowerShell**.

---

## ⭐ Start here: what's already done vs. what you do

I already scaffolded and wired up the backend for you. Here's the split:

| ✅ Already done for you | 📋 What you still need to do |
|---|---|
| Express project + all code written (`src/`) | **Install MySQL** (Section 1) — the one thing only you can do |
| All npm packages installed (`node_modules/`) | Set your MySQL password + a secret in `.env` (Section 6) |
| Prisma schema + client generated | Run the database migration (Section 4) |
| Database seed script (6 recipes + restaurants) | Seed + start the server (Sections 4 & 8) |
| Server boot-tested (`/health` works) | Point the mobile app at the backend (Section 8) |

### ⚡ Super-short version (once MySQL is installed)
```powershell
cd "c:\Users\Leo\Desktop\recipe-box\my-recipe-box-mobile-app\Backend"
# 1. Edit .env: set your MySQL password in DATABASE_URL and a JWT_SECRET (see Section 6)
npx prisma migrate dev --name init   # creates the tables in MySQL
npm run seed                         # fills them with starter recipes
npm run dev                          # starts the API at http://localhost:4000
```
If those four steps work, your backend is live. The rest of this guide explains each one and how to connect your app.

---

## Table of contents
1. [What to download & install](#1-what-to-download--install)
2. [Verify each installation](#2-verify-each-installation)
3. [How the Express project was created (from scratch)](#3-how-the-express-project-was-created-from-scratch)
4. [Connect to MySQL with Prisma](#4-connect-to-mysql-with-prisma)
5. [Project folder structure](#5-project-folder-structure)
6. [Environment variables (.env)](#6-environment-variables-env)
7. [Basic server configuration explained](#7-basic-server-configuration-explained)
8. [Run everything together (backend + app)](#8-run-everything-together-backend--app)
9. [Troubleshooting](#9-troubleshooting)
- [Appendix A: API reference](#appendix-a-api-reference)
- [Appendix B: Test the API by hand](#appendix-b-test-the-api-by-hand)
- [Appendix C: Where to go next](#appendix-c-where-to-go-next)

---

## 1. What to download & install

### 1a. Node.js — ✅ already installed
Your machine already has **Node v22.14.0** and **npm 11.2.0**, so there is nothing to download. (If you ever set up a new machine: get the **LTS** installer from <https://nodejs.org/>.)

### 1b. MySQL — 👉 you need to install this
This is the database. Install the **MySQL Community Server** plus **MySQL Workbench** (a visual tool to see your data).

1. Go to the **MySQL Installer for Windows**: <https://dev.mysql.com/downloads/installer/>
2. Download **`mysql-installer-community`** (the larger "full" download is easiest — it works offline). You can skip the Oracle login by clicking **"No thanks, just start my download."**
3. Run the installer and choose setup type **"Custom"** (or **"Developer Default"**). Make sure these two are selected:
   - **MySQL Server 8.4** (LTS)
   - **MySQL Workbench**
4. Click through **Next → Execute** to download and install.
5. On the **"Type and Networking"** step, leave the port as **`3306`** (the default).
6. On the **"Accounts and Roles"** step, set a **root password**. 👉 **Write this password down** — you'll paste it into `.env` in Section 6.
7. On **"Windows Service"**, leave *"Start the MySQL Server at System Startup"* checked so the database runs automatically.
8. Finish the installer.

> **Version note:** MySQL **8.4 LTS** is recommended and fully supported by Prisma. 8.0 also works fine. Avoid the "Innovation" (9.x) builds for now.

### 1c. Optional but recommended
- **VS Code** — code editor: <https://code.visualstudio.com/>
- **Git** — version control: <https://git-scm.com/download/win>
- A **REST client** to test endpoints without the app: the **Thunder Client** VS Code extension, or **Postman** (<https://www.postman.com/downloads/>). You can also just use PowerShell (see Appendix B).

---

## 2. Verify each installation

Open **PowerShell** and run each command. You should see a version number, not an error.

```powershell
node -v      # expect: v22.14.0  (any v18+ is fine)
npm -v       # expect: 11.2.0
```

Check MySQL (after installing it). The `mysql` command may not be on your PATH — that's OK, you can also just open **MySQL Workbench** and connect to the "Local instance" with your root password.
```powershell
# If this errors with "not recognized", MySQL is still installed — just use Workbench instead.
mysql --version
```

Check Prisma (run this **inside the Backend folder**):
```powershell
cd "c:\Users\Leo\Desktop\recipe-box\my-recipe-box-mobile-app\Backend"
npx prisma -v
```
You should see `prisma : 6.19.3` and `@prisma/client : 6.19.3`.

---

## 3. How the Express project was created (from scratch)

**You don't need to run these** — I already did them for you. This section is so you understand what happened and could recreate it on a future project.

```powershell
# 1. Make a folder and move into it
mkdir Backend
cd Backend

# 2. Create package.json (the project manifest)
npm init -y

# 3. Install the runtime libraries
npm install express cors dotenv @prisma/client bcryptjs jsonwebtoken

# 4. Install development-only tools
npm install --save-dev prisma nodemon
```

What each package does:
| Package | Purpose |
|---|---|
| **express** | The web framework — defines routes like `GET /recipes` |
| **cors** | Lets your mobile app (a different "origin") call the API |
| **dotenv** | Loads secrets from the `.env` file into the app |
| **@prisma/client** | The type-safe database client you call in code |
| **bcryptjs** | Securely hashes passwords (pure-JS, no build tools needed on Windows) |
| **jsonwebtoken** | Creates & verifies login tokens (JWT) |
| **prisma** *(dev)* | The command-line tool for migrations & the schema |
| **nodemon** *(dev)* | Auto-restarts the server when you save a file |

The `scripts` in `package.json` give you shortcuts:
```json
"dev":     "nodemon src/server.js",   // development (auto-restart)
"start":   "node src/server.js",      // production
"seed":    "node prisma/seed.js",     // fill the DB with starter data
"prisma:studio": "prisma studio"      // visual database browser
```

---

## 4. Connect to MySQL with Prisma

This is the important part. Do these **in order**.

### Step 4.1 — Make sure MySQL is running
MySQL installs as a Windows **service** that starts automatically. To confirm:
```powershell
Get-Service -Name "MySQL*"
```
Look for `Status: Running`. If it says `Stopped`, start it:
```powershell
Start-Service -Name "MySQL84"   # your service may be MySQL80 — use the name from the command above
```

### Step 4.2 — Put your password in `.env`
Open `Backend\.env` and set your MySQL root password inside `DATABASE_URL` (full details in [Section 6](#6-environment-variables-env)). Example if your password is `MyPass123`:
```env
DATABASE_URL="mysql://root:MyPass123@localhost:3306/recipe_box"
```

### Step 4.3 — Create the tables (migrate)
This reads `prisma/schema.prisma` and creates the matching tables in MySQL. Prisma will **auto-create the `recipe_box` database** if it doesn't exist yet.
```powershell
cd "c:\Users\Leo\Desktop\recipe-box\my-recipe-box-mobile-app\Backend"
npx prisma migrate dev --name init
```
Success looks like: `Your database is now in sync with your schema.` and a new folder `prisma/migrations/` appears.

> If you get an error here, it's almost always the password or MySQL not running — jump to [Section 9](#9-troubleshooting).

### Step 4.4 — Seed starter data
Fills the database with the same 6 Filipino recipes and restaurants your app started with:
```powershell
npm run seed
```
Expect: `Done. 6 recipes and 6 restaurants seeded.`

### Step 4.5 — See your data (optional but satisfying)
```powershell
npx prisma studio
```
This opens a database browser at <http://localhost:5555> in your web browser. Click the **Recipe** table — you should see all 6 recipes. Close it with `Ctrl+C` in the terminal when done.

> You can also open **MySQL Workbench** → connect to Local instance → expand the `recipe_box` schema to see the same tables.

---

## 5. Project folder structure

```
Backend/
├── prisma/
│   ├── schema.prisma        # Your data models (User, Recipe, Restaurant, Rating)
│   ├── seed.js              # Starter data (the 6 recipes + restaurants)
│   └── migrations/          # Auto-created history of DB changes (after you migrate)
├── src/
│   ├── server.js            # ▶ Entry point — starts the server listening
│   ├── app.js               # Builds the Express app (middleware + routes)
│   ├── lib/
│   │   ├── prisma.js        # One shared database connection, reused everywhere
│   │   └── asyncHandler.js  # Helper so errors in routes don't crash the server
│   ├── middleware/
│   │   ├── auth.js          # Checks the login token on protected routes
│   │   └── errorHandler.js  # Turns errors + unknown routes into clean JSON
│   └── routes/
│       ├── recipes.js       # GET /recipes, POST /recipes
│       ├── auth.js          # POST /auth/register, /auth/login, GET /auth/me
│       ├── ratings.js       # GET /ratings, PUT /ratings/:restaurantId
│       └── restaurants.js   # GET /restaurants
├── .env                     # Your secrets (password, JWT secret) — NOT committed to git
├── .env.example             # A safe template of .env (committed, no real secrets)
├── .gitignore               # Tells git to ignore node_modules/ and .env
├── package.json             # Project info, scripts, and dependency list
└── SETUP_GUIDE.md           # This file
```

**How a request flows:** `server.js` starts → hands requests to `app.js` → `app.js` sends `/recipes` requests to `routes/recipes.js` → that file uses `lib/prisma.js` to read/write MySQL → the result is sent back as JSON.

---

## 6. Environment variables (.env)

The `.env` file holds settings and secrets so they're **not** hard-coded into your source. It is git-ignored so your password never leaks. Open `Backend\.env` and set the three values:

```env
# 1) DATABASE — replace the password with your MySQL root password
DATABASE_URL="mysql://root:YOUR_PASSWORD_HERE@localhost:3306/recipe_box"

# 2) JWT SECRET — a long random string used to sign login tokens
JWT_SECRET="paste_a_long_random_string_here"

# 3) How long a login lasts, and which port the server uses
JWT_EXPIRES_IN="7d"
PORT=4000
```

### Generate a strong JWT secret
Run this and paste the output as your `JWT_SECRET`:
```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### The `DATABASE_URL` format, explained
```
mysql://root:MyPass123@localhost:3306/recipe_box
        └┬─┘ └───┬───┘ └───┬───┘ └┬─┘ └───┬────┘
        user  password    host   port   database name
```

> ⚠️ **Special characters in your password** must be URL-encoded. If your password is `p@ss:1`, write it as `p%40ss%3A1`. Common ones: `@`→`%40`, `:`→`%3A`, `/`→`%2F`, `#`→`%23`, `?`→`%3F`, space→`%20`.

**`.env.example`** is a committed copy with placeholder values, so anyone cloning the project knows which variables to set — but it contains no real secrets.

---

## 7. Basic server configuration explained

Here's the core of the server, so you understand what you're running.

**`src/server.js`** — the entry point. Loads `.env`, then starts listening:
```js
require('dotenv').config();          // load .env into process.env (must be first)
const app = require('./app');
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Recipe Box API running on http://localhost:${PORT}`);
});
```

**`src/app.js`** — assembles the app. Middleware runs on every request, then routes handle specific paths:
```js
const app = express();
app.use(cors());              // allow the mobile app to call us
app.use(express.json());      // parse JSON bodies into req.body
app.get('/health', (req, res) => res.json({ ok: true })); // quick "is it alive?" check
app.use('/recipes', recipesRouter);   // delegate /recipes/* to that file
app.use('/auth', authRouter);
app.use('/ratings', ratingsRouter);
app.use('/restaurants', restaurantsRouter);
app.use(notFound);            // any unknown route -> 404 JSON
app.use(errorHandler);        // any error -> JSON error (must be last)
```

**A route** (`src/routes/recipes.js`) — talks to the database via Prisma:
```js
router.get('/', asyncHandler(async (req, res) => {
  const recipes = await prisma.recipe.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(recipes);          // sends the array back to the app
}));
```

**Auth** (`src/routes/auth.js`) hashes passwords with bcrypt and returns a JWT token that the app stores and sends back on future requests. `src/middleware/auth.js` verifies that token on `GET /auth/me`.

---

## 8. Run everything together (backend + app)

### 8.1 — Start the backend
```powershell
cd "c:\Users\Leo\Desktop\recipe-box\my-recipe-box-mobile-app\Backend"
npm run dev
```
You'll see `Recipe Box API is running`. Leave this terminal open — it's your server. `nodemon` auto-restarts it whenever you edit a file.

### 8.2 — Confirm it works
In a **second** PowerShell window:
```powershell
Invoke-RestMethod http://localhost:4000/health     # -> ok : True
Invoke-RestMethod http://localhost:4000/recipes    # -> your 6 seeded recipes
```

### 8.3 — Point the mobile app at the backend
The app currently runs on mock data. To switch it to your real API:

**a) Find your computer's LAN IP** (needed so your phone can reach your PC — `localhost` on the phone means the *phone itself*, not your computer):
```powershell
ipconfig
```
Look for **"IPv4 Address"** under your active adapter, e.g. `192.168.1.23`.

**b) Create `Frontend\.env`** (next to `Frontend\package.json`) with:
```env
EXPO_PUBLIC_API_URL=http://192.168.1.23:4000
EXPO_PUBLIC_USE_MOCK=false
```
> Use `http://localhost:4000` only if you run the app in a **web browser or an emulator on the same PC**. For a **physical phone** with Expo Go, you must use the `192.168.x.x` address, and your phone must be on the **same Wi-Fi** as your PC.

**c) Restart Expo with the cache cleared** (env changes only apply after a restart):
```powershell
cd "c:\Users\Leo\Desktop\recipe-box\my-recipe-box-mobile-app\Frontend"
npx expo start -c
```

### 8.4 — Full end-to-end test
1. Open the app → **Sign up** with a new account. (This calls `POST /auth/register`.)
2. Add a recipe → it should appear, and show up in `Invoke-RestMethod http://localhost:4000/recipes`.
3. Rate a restaurant on the map.
4. Fully close and reopen the app → you should **stay logged in** (this proves the JWT token + `/auth/me` work).
5. Open `npx prisma studio` → confirm your new user and recipe are in MySQL. 🎉

> **Note — one small frontend change was made for you:** `Frontend/src/api/authApi.js` now stores the JWT token on login/register and sends it on `/auth/me`. This is required for staying logged in with a real backend. Nothing else in the app changed.

---

## 9. Troubleshooting

**`P1001: Can't reach database server at localhost:3306`**
MySQL isn't running. Run `Get-Service "MySQL*"`; if stopped, `Start-Service MySQL84`. Also confirm the port in `.env` is `3306`.

**`P1000: Authentication failed against database` / "Access denied for user 'root'"**
Wrong password in `DATABASE_URL`. Re-check the root password you set during install. If it has special characters, URL-encode them (Section 6). Test the password by logging into MySQL Workbench with it.

**`prisma migrate` fails with "Unknown database 'recipe_box'"**
Normally Prisma creates it automatically. If not, open MySQL Workbench → click the lightning-bolt SQL tab → run `CREATE DATABASE recipe_box;` → then re-run the migrate command.

**Port 3306 already in use / two MySQL versions installed**
You may have an older MySQL. Either uninstall the old one, or change the port and update `.env`. Check what's using it: `Get-Service "MySQL*"`.

**Backend starts but the app shows no data / network errors on a real phone**
You're using `localhost` instead of your LAN IP. Use `http://192.168.x.x:4000` in `Frontend/.env`, and make sure the phone is on the **same Wi-Fi**.

**Windows Firewall blocks the phone**
The first time you run `npm run dev`, Windows may pop up a firewall prompt — click **Allow access** (Private networks). If you dismissed it, allow Node through the firewall in *Windows Defender Firewall → Allow an app*.

**Changes to `Frontend/.env` don't take effect**
`EXPO_PUBLIC_*` variables are baked in at startup. Stop Expo and restart with `npx expo start -c` (the `-c` clears the cache).

**`Error: Cannot find module '@prisma/client'` or "did you forget to run prisma generate"**
Run `npx prisma generate` in the Backend folder. (Already done for you, but re-run it after changing `schema.prisma`.)

**CORS error in the browser console**
The backend already enables CORS for all origins in development (`app.use(cors())`). If you still see it, make sure you're hitting the right URL/port and the server is running.

**Ingredients/instructions look weird or error on save**
They're stored as JSON arrays (MySQL + Prisma can't store a plain list of strings). Always send them as arrays, e.g. `"ingredients": ["1 cup rice", "2 eggs"]` — which the app already does.

**"EADDRINUSE: address already in use :::4000"**
Another process is on port 4000. Close the old server, or change `PORT` in `.env`. Find it: `Get-NetTCPConnection -LocalPort 4000`.

---

## Appendix A: API reference

Base URL in development: `http://localhost:4000` (or `http://<your-ip>:4000` from a phone).

| Method | Path | Body | Returns | Auth |
|---|---|---|---|---|
| GET | `/health` | — | `{ ok: true }` | — |
| GET | `/recipes` | — | `Recipe[]` (newest first) | — |
| POST | `/recipes` | `{ title, category, description, prepTime, ingredients[], instructions[], image? }` | created `Recipe` | — |
| GET | `/restaurants` | — | `Restaurant[]` | — |
| GET | `/ratings` | — | `{ [restaurantId]: { taste, restaurant, updatedAt } }` | — |
| PUT | `/ratings/:restaurantId` | `{ taste, restaurant }` | `{ taste, restaurant, updatedAt }` | — |
| POST | `/auth/register` | `{ name, email, password }` | `{ id, name, email, createdAt, token }` | — |
| POST | `/auth/login` | `{ email, password }` | `{ id, name, email, createdAt, token }` | — |
| GET | `/auth/me` | — (send `Authorization: Bearer <token>`) | `{ id, name, email, createdAt }` | 🔒 JWT |

---

## Appendix B: Test the API by hand

With the server running (`npm run dev`), in a second PowerShell window:

```powershell
# List recipes
Invoke-RestMethod http://localhost:4000/recipes

# Register a user (grab the token from the response)
$body = @{ name = "Test"; email = "test@example.com"; password = "secret123" } | ConvertTo-Json
$user = Invoke-RestMethod -Method Post -Uri http://localhost:4000/auth/register -Body $body -ContentType "application/json"
$user

# Use the token to call a protected route
$headers = @{ Authorization = "Bearer $($user.token)" }
Invoke-RestMethod -Uri http://localhost:4000/auth/me -Headers $headers

# Create a recipe
$recipe = @{
  title = "Test Dish"; category = "Lunch"; description = "yum"; prepTime = 20
  ingredients = @("1 cup rice", "2 eggs"); instructions = @("Cook rice", "Fry eggs")
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:4000/recipes -Body $recipe -ContentType "application/json"

# Save a rating
$rating = @{ taste = 5; restaurant = 4 } | ConvertTo-Json
Invoke-RestMethod -Method Put -Uri http://localhost:4000/ratings/rest_adobo -Body $rating -ContentType "application/json"
```

---

## Appendix C: Where to go next

When you start vibecoding features, these are natural next steps (all optional):

- **Protect the write routes.** Right now `POST /recipes` and `PUT /ratings` are open so they work with zero app changes. To require login, add the `requireAuth` middleware: `router.post('/', requireAuth, asyncHandler(...))` — and have the app send the `Authorization: Bearer <token>` header on those calls (the same pattern already used for `/auth/me`).
- **Per-user data.** To make recipes/ratings belong to a user, add a `userId` field to those models in `schema.prisma`, run `npx prisma migrate dev --name add-user-id`, and set it from `req.userId` in the protected routes.
- **Recipe image uploads.** The app sends a local device image path today. To store real images, add an upload endpoint (e.g. `multer` + a folder or a service like Cloudinary) and save the returned URL in `recipe.image`.
- **Real password reset.** The "Forgot Password" screen is currently a mock. A real version emails a reset link/code (e.g. with `nodemailer`).
- **After ANY change to `schema.prisma`**, always run `npx prisma migrate dev --name <describe-change>` to update the database and regenerate the client.

---

### Quick command reference
```powershell
npm run dev            # start the server (auto-restarts on save)
npm run seed           # reload starter data
npx prisma studio      # visual database browser
npx prisma migrate dev --name <change>   # apply schema changes to the DB
```
```
