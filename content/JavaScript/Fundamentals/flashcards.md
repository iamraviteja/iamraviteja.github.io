---
title: JavaScript Fundamentals — Flashcards
---

## Q: What is the difference between `let`, `const`, and `var`?

**A:** `var` is function-scoped and hoisted. `let` and `const` are block-scoped. `const` prevents reassignment of the binding (but the value can still be mutated if it's an object).

---

## Q: What does `typeof null` return and why?

**A:** It returns `"object"`. This is a well-known historical bug in JavaScript — `null` is a primitive, not an object, but the check has been kept for backwards compatibility.

---

## Q: What is the difference between `==` and `===`?

**A:** `==` performs type coercion before comparing, while `===` requires both value and type to match. Always prefer `===`.

---

## Q: What is optional chaining (`?.`)?

**A:** It allows safe access to nested properties without throwing if an intermediate value is `null` or `undefined`. Example: `user?.profile?.avatar` returns `undefined` instead of throwing.

---

## Q: What is the spread operator (`...`)?

**A:** It expands an iterable or object into its individual elements. Used for shallow copying arrays/objects, merging, and passing array elements as function arguments.

---

## Q: Are functions hoisted in JavaScript?

**A:** Function *declarations* are fully hoisted (name and body). Function *expressions* (assigned to variables) are only hoisted as `undefined` if declared with `var`.
