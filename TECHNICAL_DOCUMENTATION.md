# Technical Documentation

## 1. Tech Stack Overview
The Outpro.India Corporate Digital Presence platform is built continuously combining modern, enterprise-grade technologies for both performance and scalability:

### Frontend
- **Framework**: React.js 18 + Vite
- **Routing**: React Router DOM (Client-side routing)
- **Styling**: Vanilla CSS with customized, modular class architecture (BEM-style methodology) and CSS Variables for dynamic themes.
- **Icons**: React Icons (Heroicons, FontAwesome)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: Helmet (security headers), Morgan (HTTP logging), Cors (Cross-origin resource sharing), Express JSON/URL-encoded parsers.
- **Database**: MongoDB (NoSQL) operated via Mongoose ODM.

---

## 2. Architecture Diagram
Below is the high-level architecture mapped for the Corporate Site, utilizing a decoupled Client-Server model.

```mermaid
graph TD
    Client[Frontend: React + Vite] -->|REST/JSON via Fetch| Server[Backend: Node/Express]
    Server -->|Mongoose ODM| Database[(MongoDB)]
    
    subgraph Frontend Routes
        H[Home /] 
        A[About /about]
        S[Services /services]
        P[Portfolio /portfolio]
        C[Contact /contact]
    end
    
    Client -.-> Frontend Routes

    subgraph API Endpoints
        API_C[/api/contact]
        API_P[/api/portfolio]
        API_S[/api/services]
        API_T[/api/testimonials]
    end

    Server -.-> API Endpoints
```

---

## 3. Database Schema Definitions
The database captures data in heavily structured MongoDB schemas defined via Mongoose.

### Contact Schema (Lead Generation)
| Field | Type | Modifiers | Description |
|-------|------|-----------|-------------|
| `name` | String | required, trim, max 100 | Full name of the lead |
| `email` | String | required, trim, match regex | Email address |
| `phone` | String | trim | Contact number |
| `company` | String | trim | Associated company |
| `service` | String | enum | Target service (e.g., 'web-development') |
| `message` | String | required, max 2000 | Lead enquiry details |
| `status` | String | enum, default 'new' | Internal tracking status |
| `timestamps` | Date | automatic | Created/Updated times |

### Portfolio Schema (Dynamic Case Studies)
| Field | Type | Modifiers | Description |
|-------|------|-----------|-------------|
| `title` | String | required, trim | Project Title |
| `category` | String | required, enum | Sector or Industry type |
| `description` | String | required, max 2000 | Deep dive case study |
| `client` | String | trim | Company name |
| `technologies` | Array of Strings |  | Frameworks/Tools used |
| `kpis` | Array of Objects | { label, value } | Project highlighted metrics |
| `featured` | Boolean | default false | Pin to homepage highlight |
| `isActive` | Boolean | default true | Visibility logic |

*(Additional Schemas include Services and Testimonials scaling similarly off NoSQL schemas to hold dynamic content).*
