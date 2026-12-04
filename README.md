<<<<<<< HEAD


Freelancing Platform:
Users can upload tasks / projects
Freelancers can complete them.


routes --> All the routes(e.g: authRoutes, userRoutes, projectRoutes, payementRoutes)
controllers --> Function that will handle the request and send the response
models --> All database models and schema
config --> All connection related code (usually connecting to other services, db, ai)
utils --> All the utility functions are there
.env --> Contains all the important values (like api keys, passwords etc)
.env-example: Contains same keys as env but not the actual value (used by other users as reference)


Project Sturcture
|
-frontend
    |
    - React Folder
-backend
      |
      - config
      - controllers
      - middlewares
      - models
      - routes
      - utils
      - server.js
      - .env
      - .env-example
-.gitignore
-README.md

Backend Dependencies:
express --> Creating server
mongoose --> Interacting with mongodb
cors --> Allowing different frontend to access our backend
nodemon (dev dep) --> Auto restarting server
dotenv --> For accessing varaibles defined in .env files
bcrypt --> For hashing password
jsonwebtoken --> For creating and managing jwt tokens
cookie-parser --> Used to read the cookies coming from frontend
multer --> Used to handle file uploads from frontend.

auth --> Register, Login, Logout

Frontend Dependencies:
react-router-dom --> For implementing routing
axios --> For handling apis
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
