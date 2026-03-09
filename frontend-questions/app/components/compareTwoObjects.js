/**
 * =========================================================
 * Object Comparison Notes
 * =========================================================
 *
 * Topics covered:
 * 1. Why JSON.stringify is not reliable for object comparison
 * 2. Difference between for...in and for...of
 * 3. Why inherited properties can break comparison
 * 4. How to compare shallow objects correctly
 * 5. Why `key in object` matters
 * 6. How to compare nested objects using recursion
 * 7. Difference between array holes and undefined values
 *
 * ---------------------------------------------------------
 * QUICK REVISION
 * ---------------------------------------------------------
 *
 * Shallow compare:
 * - compares only first-level keys and values
 * - nested objects are compared by reference, not by content
 *
 * Deep compare:
 * - recursively compares nested objects/arrays
 *
 * Important:
 * - `for...in` => iterates over keys (including inherited enumerable keys)
 * - `for...of` => iterates over values of iterable objects like arrays/strings
 * - plain objects are NOT directly iterable with `for...of`
 */

/* =========================================================
   1. SAMPLE OBJECTS
   ========================================================= */

const a = { a: 1, b: "23" };
const b = { a: 1, b: 23 };
const c = { b: 23, a: 1 };

/* =========================================================
   2. FIRST WAY: JSON.stringify()
   ========================================================= */

/**
 * Why this is NOT a reliable way to compare objects:
 *
 * Problem 1:
 * JSON.stringify depends on key order.
 *
 * Example:
 * { a: 1, b: 2 } and { b: 2, a: 1 }
 * may produce different strings depending on insertion order.
 *
 * Problem 2:
 * It only works well for simple serializable data.
 *
 * Problem 3:
 * It is not a true structural comparison approach.
 */

// console.log(JSON.stringify(a) === JSON.stringify(c));

/* =========================================================
   3. typeof []
   ========================================================= */

/**
 * Arrays are also objects in JavaScript.
 */

// console.log(typeof []); // "object"

/* =========================================================
   4. for...in CAN INCLUDE INHERITED PROPERTIES
   ========================================================= */

/**
 * Adding a property to Object.prototype
 * so we can understand how `for...in` behaves.
 *
 * NOTE:
 * Never do this in real projects.
 * This is only for learning.
 */
Object.prototype.test = 5;

/**
 * `for...in` iterates over enumerable keys,
 * including inherited enumerable keys.
 *
 * That is why `for...in` can be risky for object comparison.
 */

function compareObjectWrong(o1, o2) {
  if (Object.keys(o1).length !== Object.keys(o2).length) return false;

  for (let key in o1) {
    // Problem:
    // `for...in` can pick inherited keys too
    if (o1[key] !== o2[key]) return false;
  }

  return true;
}

const parent = { x: 10 };
const obj1 = Object.create(parent);
obj1.a = 1;

const obj2 = { a: 1 };

// This may behave unexpectedly because obj1 has inherited property `x`
// console.log(compareObjectWrong(obj1, obj2), "wrong compare");

/* =========================================================
   5. for...in vs for...of
   ========================================================= */

/**
 * for...in
 * - gives KEYS / INDEXES
 * - mostly used for objects
 *
 * for...of
 * - gives VALUES
 * - works on iterables like arrays, strings, maps, sets
 */

const arr = [1, 2, 3];

// for...in => indexes
for (let index in arr) {
  // console.log("for...in index:", index);
}

// for...of => values
for (let value of arr) {
  // console.log("for...of value:", value);
}

/**
 * Plain objects are not iterable, so this will fail:
 *
 * const obj = { a: 1, b: 2 };
 * for (let val of obj) {} // TypeError
 *
 * To use `for...of` with objects:
 * - Object.keys(obj)
 * - Object.values(obj)
 * - Object.entries(obj)
 */

/* =========================================================
   6. ARRAY + Object.create()
   ========================================================= */

/**
 * Arrays are objects, so we can even create inheritance from arrays.
 * Again, this is only for learning.
 */

let a1 = [1, 2, 3];
let a3 = Object.create(a1);

/**
 * a3 inherits from a1
 * It does not have its own 0,1,2 indexes initially.
 */
a3.push(4);

/**
 * Now a3 has inherited values from a1 and one own pushed value.
 * This creates weird behavior and is NOT normal array usage.
 */

// for (let i = 0; i < a3.length; i++) {
//   console.log("index access:", a3[i]);
// }

// for (let value of a3) {
//   console.log("for...of on a3:", value);
// }

/* =========================================================
   7. CORRECT SHALLOW OBJECT COMPARISON
   ========================================================= */

/**
 * Rules for safe shallow compare:
 * 1. Both should be non-null objects
 * 2. Number of keys should match
 * 3. Each key should exist in the second object
 * 4. Values should match using strict equality
 */

function compareTwoObj(o1, o2) {
  // Step 1: null check
  if (o1 === null || o2 === null) return false;

  // Step 2: type check
  if (typeof o1 !== "object" || typeof o2 !== "object") return false;

  // Step 3: get own keys only
  const k1 = Object.keys(o1);
  const k2 = Object.keys(o2);

  // Step 4: key count must be same
  if (k1.length !== k2.length) return false;

  // Step 5: compare key by key
  for (let key of k1) {
    // Important:
    // same key name must exist in o2
    if (!(key in o2)) return false;

    // shallow value compare
    if (o1[key] !== o2[key]) return false;
  }

  return true;
}

console.log(compareTwoObj({ a: 1, b: 2 }, { a: 1, b: 2 }), "=> true");
console.log(compareTwoObj({ a: 1 }, { a: 2 }), "=> false");
console.log(compareTwoObj(obj1, obj2), "=> false because inherited shape differs");

/* =========================================================
   8. WHY `key in object` MATTERS
   ========================================================= */

/**
 * Very important interview case:
 */

const as1 = { x: undefined };
const bs1 = { y: undefined };

/**
 * If we only compare:
 * o1[key] !== o2[key]
 *
 * Then:
 * o1["x"] => undefined
 * o2["x"] => undefined
 *
 * So it may wrongly look equal.
 *
 * That is why we must check:
 * if (!(key in o2)) return false;
 */

console.log(compareTwoObj(as1, bs1), "=> false");

/* =========================================================
   9. SHALLOW COMPARE LIMITATION
   ========================================================= */

/**
 * Shallow compare fails for nested objects because
 * objects are compared by reference, not by structure.
 */

const shallowObj1 = { a: 1, b: { c: 2 } };
const shallowObj2 = { a: 1, b: { c: 2 } };

console.log(shallowObj1.b === shallowObj2.b, "=> false");

/**
 * Even though both look same,
 * nested object references are different.
 */

console.log(compareTwoObj(shallowObj1, shallowObj2), "=> false");

/* =========================================================
   10. DEEP COMPARE USING RECURSION
   ========================================================= */

/**
 * Deep compare means:
 * - if value is primitive => compare directly
 * - if value is object => recursively compare inside it
 */

function deepCompareTwoObj(o1, o2) {
  // If both are exactly same primitive or same reference
  if (o1 === o2) return true;

  // If one is null or types are not objects, they are not equal
  if (
    o1 === null ||
    o2 === null ||
    typeof o1 !== "object" ||
    typeof o2 !== "object"
  ) {
    return false;
  }

  const k1 = Object.keys(o1);
  const k2 = Object.keys(o2);

  // Number of keys must match
  if (k1.length !== k2.length) return false;

  for (let key of k1) {
    // Key must exist in second object
    if (!(key in o2)) return false;

    // Recursive comparison for nested values
    if (!deepCompareTwoObj(o1[key], o2[key])) return false;
  }

  return true;
}

const deep1 = { a: 1, b: { c: 2, d: { e: 3 } } };
const deep2 = { a: 1, b: { c: 2, d: { e: 3 } } };
const deep3 = { a: 1, b: { c: 2, d: { e: 4 } } };

console.log(deepCompareTwoObj(deep1, deep2), "=> true");
console.log(deepCompareTwoObj(deep1, deep3), "=> false");

/* =========================================================
   11. ARRAY HOLE vs UNDEFINED
   ========================================================= */

/**
 * These look similar when accessed, but they are different.
 */

const holeArray = [0, , 2];
const undefinedArray = [0, undefined, 2];

console.log(holeArray[1]); // undefined
console.log(undefinedArray[1]); // undefined

/**
 * Difference:
 * - holeArray has NO actual property at index 1
 * - undefinedArray HAS property at index 1 with value undefined
 */

console.log(1 in holeArray, "=> false");
console.log(1 in undefinedArray, "=> true");

/* =========================================================
   12. WHY `i in array` IS USED IN MAP POLYFILL
   ========================================================= */

/**
 * For sparse arrays:
 * [0, , 2]
 *
 * We should skip holes.
 *
 * `if (i in this)` means:
 * "does this index actually exist?"
 */

Array.prototype.myMap = function (callbackFn) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    // Skip holes in sparse arrays
    if (i in this) {
      result[i] = callbackFn(this[i], i, this);
    }
  }

  return result;
};

console.log([0, , 2].myMap((x) => x * 2)); // [0, empty, 4]

/* =========================================================
   13. FINAL INTERVIEW NOTES
   ========================================================= */

/**
 * 1. JSON.stringify is not a reliable object comparison strategy
 *    because key order can affect output.
 *
 * 2. `for...in` iterates over keys, including inherited enumerable keys.
 *
 * 3. `for...of` iterates over values of iterables.
 *
 * 4. Plain objects cannot be directly used with `for...of`.
 *
 * 5. For shallow object comparison:
 *    - compare key lengths
 *    - check key existence
 *    - compare values
 *
 * 6. For deep comparison:
 *    - use recursion
 *
 * 7. `undefined` value and missing key are not the same thing.
 *
 * 8. In arrays:
 *    - hole means index does not exist
 *    - undefined means index exists with undefined value
 *
 * 9. `i in array` checks index existence, not truthiness.
 */