# 📘 Configuration: `retryCount`

```js
retryCount: parseInt(process.env.RETRY_COUNT || '3', 10)
```

## 🧠 Overview

This line sets the value of `retryCount` by reading an environment variable and converting it into a number. If the environment variable is not provided, it defaults to `3`.

---

## 🔍 Breakdown

### 1. `process.env.RETRY_COUNT`

- Retrieves the environment variable named `RETRY_COUNT`.
- Environment variables are always strings (or `undefined` if not set).

### 2. Fallback: `|| '3'`

- Provides a default value if `RETRY_COUNT` is not set or is falsy.

### 3. `parseInt(..., 10)`

- Converts the string value into an integer using base 10.
- Base 10 = decimal system (digits 0-9), the everyday number system.

#### Base 10 examples

```js
parseInt('3', 10);     // 3
parseInt('42', 10);    // 42
parseInt('08', 10);    // 8   (decimal, leading zero ignored)
parseInt('10', 10);    // 10  (ten)
parseInt('5abc', 10);  // 5   (stops at first non-digit)
parseInt('abc', 10);   // NaN (no digits)
```

#### Why pass `10`? Other bases give different results

```js
parseInt('10', 10);  // 10 -> base 10 (decimal)
parseInt('10', 2);   // 2  -> base 2  (binary)
parseInt('10', 8);   // 8  -> base 8  (octal)
parseInt('10', 16);  // 16 -> base 16 (hex)
```

Always pass `10` so the result is predictable.

---

## ✅ Summary

Use `RETRY_COUNT` if available, otherwise default to `3`, and convert it to a number.
