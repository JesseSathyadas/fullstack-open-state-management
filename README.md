# Full Stack Open — State Management (Part 6)

Submission repository for the University of Helsinki Full Stack Open State Management course.

## Chapter 2: Flux architecture and Zustand

- Exercise 1: Unicafe rebuilt with a Zustand store.
- Exercise 2: Playwright tests for Unicafe.
- Exercise 3: Anecdote voting stored in Zustand.
- Exercise 4: Add anecdotes using an uncontrolled form.
- Exercise 5: Split anecdote form and list into separate components.
- Exercise 6: Render anecdotes in descending vote order using non-mutating `toSorted`.

## Run the applications

```bash
cd unicafe && npm install && npm run dev
cd anecdotes && npm install && npm run dev
```

## Run the tests

```bash
cd unicafe-tests && npm install && npx playwright install chromium && npm test
cd anecdotes-tests && npm install && npx playwright install chromium && npm test
```

The starter repository's remaining directories are retained for the later chapters of Part 6.
