<div align="center">

# Blue Pearl

### Explore Earth. Learn through missions. Make every discovery count.

An interactive learning platform that turns Earth and environmental science into a role-based journey of lessons, quizzes, progress, and earned badges.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Sanity](https://img.shields.io/badge/Content-Sanity-f03e2f?logo=sanity)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47a248?logo=mongodb)

</div>

---

## About

Blue Pearl is built around short, discoverable learning missions. Learners choose a science role, select a level, open available lessons, watch lesson content, and test what they have learned with a quiz. Completed missions and earned badges are associated with their Clerk account and shown on the dashboard.

## NASA Space Apps Challenge 2025

Our team created Blue Pearl as a project for the **NASA Space Apps Challenge 2025**. We wanted to make Earth and environmental science more approachable through interactive, role-based learning missions.

Blue Pearl is a community challenge project and is not an official NASA product or endorsement.

### Learning roles

- **Climate Data Analyst** — explore climate observations and evidence.
- **Disaster Manager** — learn about environmental hazards and response.
- **Marine Biologist** — discover ocean systems and marine life.
- **Pollution Investigator** — investigate pollution and its impacts.

Lessons, levels, quizzes, and badge definitions are managed in Sanity Studio. Per-user lesson progress and earned badge records are stored in MongoDB.

## Features

- Role-themed learning paths and level selection
- Responsive, scrollable lesson map with numbered lesson positions
- Sanity-managed lesson video, thumbnail, and description
- Quiz flows with feedback, next-question, and submit actions
- Clerk authentication
- Lesson completion, scores, and badge awards
- Dashboard view of badges earned by the signed-in learner
- Contact form that stores messages in Sanity

## Tech stack

| Area | Tools |
| --- | --- |
| Web application | Next.js App Router, React, TypeScript |
| Authentication | Clerk |
| Content management | Sanity Studio and GROQ |
| User progress | MongoDB and Mongoose |
| UI and styling | Tailwind CSS, Radix UI |
| Animation and visuals | Framer Motion, GSAP, Three.js, Recharts |

## Project layout

```text
BluePearl/
├── nextjs-blue-pearl/        # Next.js application
│   └── src/
│       ├── app/              # Pages, layouts, and API routes
│       ├── components/       # Landing, explore, quiz, and dashboard UI
│       ├── lib/              # MongoDB, Sanity, and shared helpers
│       └── models/           # Mongoose progress and badge models
└── studio-blue-pearl/        # Sanity Studio and content schemas
    └── schemaTypes/          # Roles, levels, lessons, quizzes, and badges
```

## Getting started

### Requirements

- Node.js 20 or newer
- npm
- Clerk application credentials
- MongoDB connection string
- Sanity project and dataset

### Configure the web app

Create `nextjs-blue-pearl/.env.local`:

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

MONGODB_URI=your_mongodb_connection_string

NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=your_sanity_dataset
SANITY_API_TOKEN=your_sanity_write_token
```

Keep private keys and database credentials out of source control. The Sanity API token is needed for server-side content writes such as contact messages; do not expose it with a `NEXT_PUBLIC_` prefix.

### Run the Next.js app

```powershell
cd nextjs-blue-pearl
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Run Sanity Studio

In another terminal:

```powershell
cd studio-blue-pearl
npm install
npm run dev
```

The Studio config currently targets the Blue Pearl Sanity project and dataset. Make sure the web app's Sanity environment values point to the same project and dataset.

## Content setup

Create and publish content in Sanity in this order:

1. **Roles** — title, slug, description, and optional image.
2. **Levels** — title, slug, description, age range, image, and display order.
3. **Lessons** — title, slug, role reference, level reference, video/thumbnail, and order.
4. **Quizzes** — connect a quiz to a lesson and add its questions and answer options.
5. **Badges** — define optional lesson-completion badges and their icons.

The exploration route uses role and level references to find lessons. A lesson only appears as available for the role/level pair referenced by its Sanity document.

## Useful commands

From `nextjs-blue-pearl/`:

```bash
npm run dev       # Start local development
npm run lint      # Run ESLint
npm run build     # Build and type-check the production app
npm run start     # Serve the production build
```

From `studio-blue-pearl/`:

```bash
npm run dev       # Start Sanity Studio locally
npm run build     # Build the Studio
npm run deploy    # Deploy the Studio
```

## Progress and badge flow

1. A learner completes a quiz.
2. The app submits the lesson slug, score, role, and level to `/api/progress`.
3. The server resolves the Sanity lesson ID and stores the completion in MongoDB.
4. Eligible threshold badges and configured lesson badges are recorded for that Clerk user.
5. The dashboard reads `/api/progress` and renders that user's recorded badges, including Sanity badge artwork where configured.

## Notes

- The lesson map always reserves ten numbered positions. Published lessons are clickable; empty positions show a lock and an unavailable-lesson message.
- The dashboard profile/progress chart still contains presentation/demo values; earned badge records are loaded from the user's saved data.
- The two applications have separate dependencies and should be installed and run from their respective folders.

