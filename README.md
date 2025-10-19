# SmileWhite Lab Results Dashboard

A Next.js application for viewing and managing lab test results.  
Supports filtering, searching, status updates, and feedback via MUI Snackbars.

---

## Setup Instructions

### Install dependencies
npm install

### Start development server
npm run dev

### Run tests
npm run test

### (Optional) Run tests and dev server together
npm run devTest



### Architectural Choices
## React Query over Redux

- Handles caching, loading, and error states automatically.

- Less boilerplate than Redux + Thunks.

- Auto-refetch after mutations (e.g., status update).


## Logic extracted into pure functions

- Example: filterResults and formatDate live in utils/.

- Easier to test with simple unit tests.

- Hooks become thin wrappers, focused on data + UI.


## Controlled Components for Filters

- Search, status, and test type filters are fully controlled by React state to avoid sync issues.


## MUI only where useful

- Only used for Snackbar (clean + accessible) and Icon

- Main styling done with Tailwind for simplicity & customization.


## Separation of Concerns

- API layer isolated in api/

- Reusable UI components in components/

- Basic reusable helpers in utils/

- Data fetching in hooks

- Tests in __tests__ (mirrors structure of the app)


### Trade-offs / Assumptions
## Using React Query means:

- We rely on its caching rather than manual state management.

- Slight learning curve but cleaner long-term.

## No Redux to keep things lightweight.

- Redux was overkill for this scope.

- React Query + local component state was enough.

## Error boundaries are not implemented globally.

- We handle API errors locally with snackbars.

- Could add a global boundary in production.


### Tech Stack

- Next.js 15 (App Router)

- React 19

- TypeScript

- TailwindCSS

- MUI (Snackbar only and Icons)

- React Query

- Jest + React Testing Library


### Summary

This project focuses on clean separation of concerns, testability, and a modern React architecture using React Query and utility-based logic. The combination of Tailwind + lightweight MUI keeps the UI flexible without heavy dependencies.