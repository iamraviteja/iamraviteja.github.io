---
title: Async JavaScript
description: Promises, async/await, and the event loop
---

## The Event Loop

JavaScript is single-threaded. The event loop processes:
1. **Call stack** — synchronous code
2. **Microtask queue** — Promise callbacks (`.then`, `async/await`)
3. **Task queue** — `setTimeout`, `setInterval`, I/O callbacks

Microtasks run before the next task.

## Promises

A `Promise` represents a value that may be available now, in the future, or never.

```js
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve("done"), 1000);
});

p.then(value => console.log(value))
 .catch(err => console.error(err))
 .finally(() => console.log("cleanup"));
```

**States:** `pending` → `fulfilled` or `rejected`

## async/await

Syntactic sugar over Promises — makes async code read like synchronous code.

```js
async function fetchUser(id) {
  try {
    const res = await fetch(`/api/users/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch user:", err);
    throw err;
  }
}
```

## Parallel Execution

```js
// Sequential (slow — waits for each)
const a = await fetchA();
const b = await fetchB();

// Parallel (fast — both start at once)
const [a, b] = await Promise.all([fetchA(), fetchB()]);
```

## Promise Combinators

| Method | Resolves when | Rejects when |
|---|---|---|
| `Promise.all` | all resolve | any rejects |
| `Promise.allSettled` | all settle | never |
| `Promise.race` | first settles | first rejects |
| `Promise.any` | first resolves | all reject |
