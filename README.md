# Restaurant Food Inventory
The application manages the inventory of food ingredients and stock levels. It helps chefs and restaurant managers easily track product availability and organize restocking.
## Data model
| Field         | Type         | Notes                                      |
| ------------- | ------------ | ------------------------------------------ |
| ingredient    | text         | required, max 100 chars                    |
| needs restock | boolean      | toggled from the list, default false       |
| storage       | fixed values | Pantry, Fridge, Freezer                    |
| category      | relation     | Vegetables, Meat, Dairy, Dry Goods         |
| user          | relation     | the owner of the item (from week 11)       |

Sample data used across all stages:
1. Tomatoes, available, Fridge
2. Beef Tenderloin, needs restock, Freezer
3. Wheat Flour, available, Pantry

## How to run
Open `index.html` in a browser. No build step, no server.

### Stage 2 Verification Table

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S2-R1 | JS file linked, logs on page load | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/mockup/index.html#L68]| open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/mockup/alimente.js#L3-L7]| read |
| S2-R3 | list, count, search, add, toggle, delete | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/mockup/alimente.js#L17-L84] | console output |
| S2-R4 | add rejects empty name and invalid tag | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/mockup/alimente.js#L41-L50] | last 2 console lines |
| S2-R5 | original array unchanged after add | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/mockup/alimente.js#L97] | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md], [ai-log/etapa-02.md]| read |
| S2-R7 | commit "Stage 2" pushed | [link to the commit] | commit history|

- [x] **S2-R1** JavaScript file is linked to the page and logs output to the console on load.
- [x] **S2-R2** The array contains at least three items, each having an id, name, state, and fixed tag.
- [x] **S2-R3** Functions for listing, counting, searching, adding, toggling, and deleting work correctly.
- [x] **S2-R4** Adding an item rejects an empty name and an invalid tag, displaying an error message in the console.
- [x] **S2-R5** The original array remains unchanged after adding a new item, as proven in the console.
- [x] **S2-R6** README includes the Stage 2 section, and `ai-log/etapa-02.md` is fully completed.
- [x] **S2-R7** The commit `Stage 2: ...` is pushed to GitHub.

## Stage 3 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | npm run dev starts without errors | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/package.json] | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L56-L58] | edit data, save |
| S3-R3 | data from README, not from the example | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L8-L10] | compare with README |
| S3-R4 | stage 1 styles reused | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.css#L2-L16] | look at the page |
| S3-R5 | node_modules ignored, build passes | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/.gitignore#L10] | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md], [etapa-03.md] | read |
| S3-R7 | commit "Stage 3" pushed | [commit_link]cd | commit history |

## Stage 4 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/tree/main/frontend/src/components] | open folder |
| S4-R2 | card receives data through props | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/components/AlimentCard.jsx#L3-L10] | read |
| S4-R3 | map + key={id}, no console warnings | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/components/AlimentList.jsx#L10-L17] | F12, Console |
| S4-R4 | message for empty list | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/components/AlimentList.jsx#L4-L5] | set array to [] |
| S4-R5 | state changes the card look | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/components/AlimentCard.jsx#L12-L15] | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [link_README.md], [link_etapa-04.md] | read |
| S4-R7 | commit "Stage 4" pushed | [link_commit] | commit history |

### Lista de verificare a etapei
- [x] **S4-R1** Există cel puțin două componente în `src/components/`, câte una pe fișier.
- [x] **S4-R2** Cardul primește datele prin props și nu citește array-ul direct.
- [x] **S4-R3** Lista este randată cu `map` și `key={id}`, fără avertismente în consolă.
- [x] **S4-R4** Lista goală afișează un mesaj.
- [x] **S4-R5** Starea elementului modifică aspectul cardului.
- [x] **S4-R6** README-ul este actualizat, iar `ai-log/etapa-04.md` este completat.
- [x] **S4-R7** Commit-ul Stage 4 este publicat pe GitHub.

## Stage 5 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L19] | read |
| S5-R2 | toggling changes state and card look | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L23-L27 ], [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/components/AlimentCard.jsx#L12-L21] | click a checkbox |
| S5-R3 | delete removes the item | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L30-L32], [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/components/AlimentCard.jsx#L33-L37] | click Delete |
| S5-R4 | header counter derived, not in state | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L42] | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [lhttps://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L23-L27] | read |
| S5-R6 | light / dark toggle: state + data-theme on html | [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.jsx#L35-L39], [https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/b1f9f440b8e24be449321c77c6fc065d48793a31/frontend/src/App.css#L97-L111] | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [link_README.md], [link_etapa-05.md] | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [link_commit] | commit history |

### Lista de verificare a etapei
- [x] **S5-R1** Lista este păstrată în `useState`, în componenta părinte.
- [x] **S5-R2** Bifarea schimbă starea elementului și aspectul cardului.
- [x] **S5-R3** Ștergerea elimină elementul din listă.
- [x] **S5-R4** Contorul din antet se actualizează automat, fără să fie păstrat în state.
- [x] **S5-R5** Actualizările sunt imutabile: nu există push, splice sau atribuiri pe elementele din state.
- [x] **S5-R6** Butonul din antet comută între tema luminoasă și cea întunecată, în ambele direcții, indiferent de tema sistemului.
- [x] **S5-R7** Consola nu conține avertismente; README-ul și `ai-log/etapa-05.md` sunt actualizate.
- [x] **S5-R8** Commit-ul Stage 5 este publicat pe GitHub.
## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state.

# terminal 1,
npm run api
http://localhost:3001

# terminal 2,
npm run dev
http://localhost:5173
### Tabelul de verificare al Etapei 6

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | package.json#L7, db.json | open localhost:3001/alimente |
| S6-R2 | data no longer in React code | App.jsx#L13 (useState([])) | read |
| S6-R3 | loading message while waiting | App.jsx#L88 | --delay 4000 |
| S6-R4 | error message when API is down | App.jsx#L90-L94 | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | api.js#L1-L9, .env.example | search for fetch |
| S6-R6 | README Stage 6 section + AI log | README.md, ai-log/etapa-06.md | read |
| S6-R7 | commit "Stage 6" pushed | [aici vei pune linkul de la github] | commit history |

## Stage 7: form and validation

Controlled form (`FormularAliment.jsx`) for adding new food items with client-side validation (non-empty title), connected to `json-server` (`POST`, `PATCH`, `DELETE`). Includes error handling when the API is unavailable (preserving form input) and `data-testid` attributes for automated testing.

### Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form adds a new item via POST | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/FormularAliment.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/api.js` | submit form, check list & `db.json` |
| S7-R2 | client-side validation blocks empty submit | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/FormularAliment.jsx` | submit empty title, check error & Network |
| S7-R3 | toggle availability persists via PATCH | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentePage.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/api.js` | toggle checkbox, refresh page |
| S7-R4 | delete item persists via DELETE | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentePage.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/api.js` | click Șterge, refresh page |
| S7-R5 | API error shown without clearing form input | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/FormularAliment.jsx` | stop `json-server`, submit form |
| S7-R6 | `data-testid` attributes present on form & items | `FormularAliment.jsxhttps://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/FormularAliment.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/AlimentCard.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/AlimentList.jsx` | `querySelectorAll` in console |
| S7-R7 | README Stage 7 section + AI log | `README.md`, `ai-log/etapa-07.md` | read |
| S7-R8 | commit "Stage 7" pushed | [link către commit-ul Stage 7] | commit history |

## Stage 8: routing and detail page

Three pages behind React Router: the list, a detail page at `/alimente/:id`, and an about page, plus a 404 page. Component styles moved to CSS Modules.

### Stage 8 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/App.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/Layout.jsx` | click links, watch Network |
| S8-R2 | click on an item opens its detail page | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/AlimentCard.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentDetaliuPage.jsx` | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentDetaliuPage.jsx` | refresh `/alimente/1`, open `/alimente/999` |
| S8-R4 | unknown URL shows the app 404 page | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/App.jsx` (`path="*"`), `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/NotFoundPage.jsx` | open `/ceva` |
| S8-R5 | each component has its `.module.css`; `index.css` only shared styles | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/tree/main/frontend/src/components`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/tree/main/frontend/src/pages`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/index.css` | read |
| S8-R6 | `data-testid` attributes from tables 7.3 and 8.2; detail route `/alimente/:id` | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/Layout.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/components/AlimentCard.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentDetaliuPage.jsx`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/NotFoundPage.jsx` | `querySelector` in the console |
| S8-R7 | README Stage 8 section + AI log | `README.md`, `ai-log/etapa-08.md` | read |
| S8-R8 | commit "Stage 8" pushed | [link către commit-ul Stage 8] | commit history |

## Stage 9 · Custom Backend in Node.js and Express

In this stage, `json-server` was removed and replaced with a custom REST API server built with **Node.js** and **Express** on port `3001`, featuring strict server-side data validation (`validation.js`), separation of the application configuration (`app.js`) from server startup (`server.js`), and CORS configuration for the React application.

### Stage 9 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 |https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/package.json , https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/server.js | run it, open /health|
| S9-R2 | All five routes answer with the right codes (GET, GET /:id, POST, PATCH /:id, DELETE /:id) | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/alimente.js | curl commands from README |
| S9-R3 | Invalid data returns 400 with a clear { error: "..." } message | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/validation.js| POST with empty title |
| S9-R4 | React app works with json-server removed | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/package.json , https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/api.js | stop everything but backend |
| S9-R5 | No CORS errors in the browser console | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/app.js |open console |
| S9-R6 | README Stage 9 section + AI log| https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/README.md| read |
| S9-R7 |Commit "Stage 9: ..." pushed | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/commit/c4ee6be6c000ab4412c7c24f75d19bb280ef3f5a |link to the commit |

## Stage 10 · Persistence and Full CRUD (MariaDB)

In this stage, the **Gestiune Alimente** application data was migrated from server memory into a **MariaDB** relational database running in a Docker container, while completing full CRUD operations (create, read with `LEFT JOIN`, full update, toggle, and delete) across both the backend API and the React frontend.

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 |Three tables with primary and foreign keys (users, categorii, alimente) |https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/database/schema.sql|read|
| S10-R2 | Data survives server and container restart|https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/docker-compose.yml | restart, refresh |
| S10-R3 | List shows the category name via LEFT JOIN|https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/alimente.js|open the list |
| S10-R4 | Add, edit, toggle, delete from the UI | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentDetaliuPage.jsx , https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/pages/AlimentePage.jsx| try each |
| S10-R5 | No SQL built from client values (all queries use ? placeholders) | https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/alimente.js|search for "${" in queries |
| S10-R6 | .env not on GitHub, app user is not root (alimente_user)|https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/.gitignore , https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/.env.example, https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/.env.example| repo file list |
| S10-R7 |compose up starts the DB, down -v resets it| https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/docker-compose.yml |run both |
| S10-R8 |README Stage 10 section + AI log| https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/README.md |read |
| S10-R9 |Commit "Stage 10: ..." pushed |https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/commit/b0c579d5282ce3fbe8016ef649967925e4df5fa4  |link to the commit |
## Stage 11: authentication

Register and login with hashed passwords (`bcryptjs`) and JWT (`jsonwebtoken`). Every food item belongs to a user, and the user id always comes from the verified token (`req.user.id`), never from the request body. Demo accounts: `ana@restaurant.local` and `bogdan@restaurant.local`, password `parola123`.

### Stage 11 Verification Table

| ID | Requirement | Where | How to check |
| :--- | :--- | :--- | :--- |
| **S11-R1** | Register creates an account; password stored only as a bcrypt hash | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/auth.js` | `SELECT parola_hash FROM users` |
| **S11-R2** | Wrong login returns `401` with a message that does not say what was wrong | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/auth.js` | wrong password, unknown email |
| **S11-R3** | Protected route returns `401` without token | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/app.js`, `backend/src/middleware/auth.js` | curl without header |
| **S11-R4** | Two users see different lists | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/alimente.js` (`req.user.id`) | log in as Ana, then Bogdan |
| **S11-R5** | Another user's item gives `404` on read, update and delete | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/alimente.js` (`loadAliment`) | curl with Ana's token on Bogdan's id |
| **S11-R6** | `user_id` comes only from `req.user.id` | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/src/routes/alimente.js` | search for `DEMO_USER_ID`, `req.body.user_id` |
| **S11-R7** | Refresh keeps the session, logout closes it | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/src/auth/AuthContext.jsx | refresh, then Ieșire |
| **S11-R8** | README Stage 11 section + AI log | `README.md`, `ai-log/etapa-11.md` | read |
| **S11-R9** | Commit `"Stage 11: ..."` pushed | commit history | link to the commit |

## Stage 12: Docker Compose

The whole app runs with one command: `nginx` serves the built React frontend, Node/Express runs the API, and MariaDB keeps the data in a persistent volume (`cp .env.example .env` && `docker compose up --build`).

App: `http://localhost:8080` · API: `http://localhost:3001`

### Stage 12 Verification Table

| ID | Requirement | Where | How to check |
| :--- | :--- | :--- | :--- |
| **S12-R1** | On a clean clone, `compose up --build` starts all three services | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/docker-compose.yml`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/backend/Dockerfile`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/Dockerfile` | clone, `cp .env.example .env`, up |
| **S12-R2** | App opens on 8080 and login works | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/docker-compose.yml` (`CORS_ORIGIN`, `VITE_API_URL`) | open `localhost:8080` |
| **S12-R3** | Refresh on a detail page is not a 404 | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/frontend/nginx.conf` (`try_files`) | refresh `/alimente/2` |
| **S12-R4** | Data survives `compose down` + `up` | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/docker-compose.yml` (`db_data`) | down, up, check |
| **S12-R5** | `.env.example` in the repo, `.env` not | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/.env.example`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/blob/main/.gitignore` | repo file list |
| **S12-R6** | `package-lock.json` committed for both projects | `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/tree/main/backend`, `https://github.com/Isbyn/Sistem-de-gestiune-a-alimentelor-unui-restaurant/tree/main/frontend` | repo file list |
| **S12-R7** | README Stage 12 section + AI log | `README.md`, `ai-log/etapa-12.md` | read |
| **S12-R8** | Commit `"Stage 12: ..."` pushed | commit history | link to the commit |

## AI usage
| Tool          | Used for                                               |
| ------------- | ------------------------------------------------------ |
| Gemini        | generating theme description and data model, stage 1   |
|               | adapting the laboratory requirements to restaurant food management, stage 2|
|               | resolving Vite/React errors, stage 3|
|               | add interactive checkboxes, delete buttons, and a dark mode toggle to the React application|
                                                      
Details per stage: see the ai-log/ folder.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: project initiation (Vite & React)
- [x] Stage 4: rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12