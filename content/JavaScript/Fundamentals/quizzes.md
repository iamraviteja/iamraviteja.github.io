---
title: JavaScript Fundamentals — Quiz
---

## Question 1

What is the output of:

```js
console.log(typeof null);
```

- A) `"null"`
- B) `"undefined"`
- C) `"object"` ✓
- D) `"boolean"`

**Explanation:** `typeof null` returns `"object"` due to a historical bug in the language.

---

## Question 2

Which variable declaration is block-scoped?

- A) `var`
- B) `let` ✓
- C) Both `var` and `let`
- D) Neither

---

## Question 3

What does the following code log?

```js
const arr = [1, 2, 3];
console.log(arr.reduce((acc, x) => acc + x, 10));
```

- A) `6`
- B) `16` ✓
- C) `10`
- D) `undefined`

**Explanation:** The initial accumulator is `10`, so `10 + 1 + 2 + 3 = 16`.

---

## Question 4

What does optional chaining (`?.`) return when the property doesn't exist?

- A) `null`
- B) `0`
- C) Throws a TypeError
- D) `undefined` ✓

---

## Question 5

What is the strict equality check for?

```js
1 === "1"
```

- A) `true`
- B) `false` ✓

**Explanation:** `===` does not coerce types. `1` (number) and `"1"` (string) are different types.
