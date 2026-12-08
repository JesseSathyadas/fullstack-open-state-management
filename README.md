# Full Stack Open — State Management (Part 6)

Submission repository for the University of Helsinki Full Stack Open State Management course.

## Chapter 2: Flux architecture and Zustand
- Exercises 1–6: Unicafe with Zustand, tests, anecdote voting, uncontrolled form, component separation, and vote sorting.

## Chapter 4: React Query, useReducer and Context
- Exercise 6.19: Fetch anecdotes with TanStack Query and display an error-only view when the API is unavailable.
- Exercise 6.20: Create anecdotes through a React Query mutation and update the cache.
- Exercise 6.21: Persist votes through a mutation and update the cached server state.
- Exercise 6.22: Manage notifications with `useReducer` and Context; show them for five seconds after create/vote.
- Exercise 6.23: Surface the backend validation error for anecdotes shorter than five characters.

## Run the Chapter 4 application

Terminal 1:
```bash
cd query-anecdotes
npm install
npm run server
```

Terminal 2:
```bash
cd query-anecdotes
npm run dev
```

## Run Chapter 4 tests
```bash
cd query-anecdotes-tests
npm install
npx playwright install chromium
npm test
```

The Chapter 3 and later exercises remain separate from this Chapter 4 implementation.
