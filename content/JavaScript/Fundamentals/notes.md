---
title: JavaScript Fundamentals
description: Core JavaScript concepts every developer should know
---

## Variables

JavaScript has three ways to declare variables:

```js
var x = 1;   // function-scoped, hoisted
let y = 2;   // block-scoped
const z = 3; // block-scoped, immutable binding
```

Prefer `const` by default, `let` when reassignment is needed.

## Data Types

**Primitives:** `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`

**Reference:** `object` (includes arrays, functions)

```js
typeof "hello"     // "string"
typeof 42          // "number"
typeof null        // "object" (historical bug)
typeof undefined   // "undefined"
typeof []          // "object"
typeof function(){} // "function"
```

## Functions

```js
// Function declaration (hoisted)
function greet(name) {
  return `Hello, ${name}!`;
}

// Arrow function (lexical `this`)
const double = (n) => n * 2;

// Default parameters
function add(a, b = 0) {
  return a + b;
}
```

## Arrays

```js
const arr = [1, 2, 3];

arr.map(x => x * 2);     // [2, 4, 6]
arr.filter(x => x > 1);  // [2, 3]
arr.reduce((acc, x) => acc + x, 0); // 6

// Spread
const copy = [...arr, 4]; // [1, 2, 3, 4]
```

## Objects

```js
const person = { name: "Alice", age: 30 };

// Destructuring
const { name, age } = person;

// Spread
const extended = { ...person, city: "NYC" };

// Optional chaining
const city = person?.address?.city; // undefined (no error)
```

## Equality

```js
1 == "1"   // true  (loose, type coercion)
1 === "1"  // false (strict, no coercion)
```

Always use `===` to avoid unexpected coercions.
