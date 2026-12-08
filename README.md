# Full Stack Open — State Management (Part 6)

## Chapter 2: Flux architecture and Zustand
Exercises 1–6: Unicafe with Zustand, tests, anecdote voting, uncontrolled creation form, component separation and vote sorting.

## Chapter 3: Complex state, fetch, testing
Exercises 7–18 are implemented in `anecdotes`:
- 7: Filter anecdotes through a dedicated Filter component and Zustand state.
- 8: Initialize from JSON Server with the Fetch API.
- 9: Persist new anecdotes with POST.
- 10: Persist votes with PUT.
- 11: Five-second create/vote notifications in a separate Zustand store.
- 12: Delete only anecdotes with zero votes.
- 13: Playwright checkup and GitHub Actions workflow.
- 14–18: Tests for initialization, sorting, filtering, voting and genuine UI behaviour.

The store uses Zustand's devtools middleware and a Vitest unit-test suite. Derived filtered data uses `useShallow` to avoid unstable array references.

### Run Chapter 3
Terminal 1: `cd anecdotes && npm install && npm run server`
Terminal 2: `cd anecdotes && npm run dev`

Tests:
```bash
cd anecdotes
npm run test:unit
npm run lint
npm run build
```
In another terminal:
```bash
cd anecdotes-tests
npm install
npx playwright install chromium
npm test
```

## Chapter 4: React Query, useReducer and Context
Exercises 6.19–6.23: TanStack Query fetching, create/vote mutations, Context + useReducer notifications, and backend validation handling.

Run the Chapter 4 server with `cd query-anecdotes && npm install && npm run server`, then run `npm run dev` in another terminal from that directory.

Run Chapter 4 tests with `cd query-anecdotes-tests && npm install && npx playwright install chromium && npm test`.
