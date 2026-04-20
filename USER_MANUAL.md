# User Manual & Content Management Guide

Welcome to the Outpro.India Administrator Guide. This manual outlines how to manage, edit, and expand the website's content effectively.

## 1. Editing Core Page Content (Static)
Currently, static content properties on pages like Home, About, and Contact are stored directly within the React Front-End.

**To edit page text or replace images:**
1. Navigate to the `client/src/pages/` directory.
2. Locate the specific page folder (e.g., `client/src/pages/About/About.jsx`).
3. Inside the file, localize the variable storing the text (e.g., the `team` array, or `milestones` array) or the HTML markup.
4. Modify the strings (text wrapped in quotes or HTML tags).
5. Save the file. If you are running locally (`npm run dev`), the changes will hot-reload instantly.

## 2. Adding New Pages
To expand the site taxonomy natively:
1. **Create the Page Folder**: In `client/src/pages/`, create a new folder (e.g., `Careers`).
2. **Setup Component**: Create `Careers.jsx` and `Careers.css` inside that folder.
3. **Register Route**: Open `client/src/App.jsx`.
    - Import your new page: `import Careers from './pages/Careers/Careers';`
    - Add it to the routing table inside `<Routes>`:
      `<Route path="/careers" element={<Careers />} />`
4. **Update Navigation**: Open `client/src/components/Navbar/Navbar.jsx`.
    - Add the new path to the `navLinks` array: 
      `{ path: '/careers', label: 'Careers' }`

## 3. Managing Form Submissions (Lead Generation)
The Contact form is directly tied to the database (`/api/contact`).
- When users submit the form via `/contact`, it fires a `POST` request to your backend.
- The lead is saved in the MongoDB collection `contacts`.
- **To View Leads:** Connect to your MongoDB via **MongoDB Compass** and query the `outpro-india` database's `contacts` collection.
- *Note: A CMS Dashboard extension can be built in Phase 2 to allow visual tracking directly on the website.*

## 4. Managing Portfolio / Testimonials
Your Backend API supports dynamic entries via MongoDB for features like the Portfolio.
- Use tools like Postman or an internal backend panel to send `POST` requests to `/api/portfolio` mapped to the schema properties (Title, Category, Client, KPI's). 
- Alternatively, modify the fallback static array (`const portfolio = [...]`) inside `client/src/pages/Home/Home.jsx` if operating without database synchronization.
