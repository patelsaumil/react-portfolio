# React Portfolio

A simple, clean **React portfolio** that shows **static + dynamic** Projects and Skills.
Dynamic data is fetched from an **Admin backend** (Express + MongoDB), and merged with local static data so the site still works even if the API is down.

> **Highlights**
> - Single-page layout with sections: Hero, About, Services, Skills, Projects, Contact.
> - **Admin-connected**: fetch Projects and Skills from your API.
> - **Static fallbacks** so your page never looks empty.
> - Simple, readable CSS (no heavy frameworks required).
> - Student-friendly file structure and hooks.

---

##  Tech Stack

- **Frontend**: React (Vite), simple CSS
- **Data**: Fetch from Admin API (`/api/projects`, `/api/skills`) + local `static.js`

---
## Front end Live link 
https://react-portfolio-pied-one-75.vercel.app/
---

## ⚙ Environment

Create a `.env` in the project root:

```env
VITE_API_BASE=https://admin-portfolio-y4xa.onrender.com


