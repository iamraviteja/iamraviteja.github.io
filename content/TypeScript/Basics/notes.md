---
title: TypeScript Basics
description: Static typing for JavaScript
---

## What is TypeScript?

TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional static types, interfaces, and modern ECMAScript features.

## Basic Types

```ts
let name: string = "Alice";
let age: number = 30;
let active: boolean = true;
let data: unknown = fetchData(); // safe unknown
let anything: any = "avoid this"; // unsafe escape hatch
```

## Arrays and Tuples

```ts
const nums: number[] = [1, 2, 3];
const mixed: [string, number] = ["id", 42]; // tuple
```

## Interfaces and Types

```ts
interface User {
  id: number;
  name: string;
  email?: string; // optional
}

type Point = { x: number; y: number };

// Extending
interface AdminUser extends User {
  role: "admin";
}
```

## Union and Intersection Types

```ts
type StringOrNumber = string | number;
type Combined = User & { createdAt: Date };
```

## Generics

```ts
function identity<T>(value: T): T {
  return value;
}

function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
```

## Type Narrowing

```ts
function format(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase(); // TS knows it's string here
  }
  return value.toFixed(2); // TS knows it's number here
}
```

## Utility Types

```ts
type Partial<T>   // all properties optional
type Required<T>  // all properties required
type Readonly<T>  // all properties readonly
type Pick<T, K>   // subset of properties
type Omit<T, K>   // exclude properties
type Record<K, V> // key-value map
```
