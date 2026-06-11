import { Node } from './Node.js';

export class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];

    while (current !== null) {
      if (current.key === key) {
        current.value = value;
        return;
      }
      current = current.nextNode;
    }

    const newNode = new Node(key, value, this.buckets[index]);
    this.buckets[index] = newNode;
    this.size++;

    if (this.size > this.capacity * this.loadFactor) {
      this.resize();
    }
  }

  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;

    for (let i = 0; i < oldBuckets.length; i++) {
      let current = oldBuckets[i];
      while (current !== null) {
        this.set(current.key, current.value);
        current = current.nextNode;
      }
    }
  }

  get(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];

    while (current !== null) {
      if (current.key === key) {
        return current.value;
      }
      current = current.nextNode;
    }

    return null;
  }

  has(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];

    while (current !== null) {
      if (current.key === key) {
        return true;
      }
      current = current.nextNode;
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    let current = this.buckets[index];
    let previous = null;

    while (current !== null) {
      if (current.key === key) {
        if (previous === null) {
          this.buckets[index] = current.nextNode;
        } else {
          previous.nextNode = current.nextNode;
        }
        this.size--;
        return true;
      }
      previous = current;
      current = current.nextNode;
    }

    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;
  }

  keys() {
    let allKeys = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];
      while (current !== null) {
        allKeys.push(current.key);
        current = current.nextNode;
      }
    }
    return allKeys;
  }

  values() {
    let allValues = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];
      while (current !== null) {
        allValues.push(current.value);
        current = current.nextNode;
      }
    }
    return allValues;
  }

  entries() {
    let allEntries = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let current = this.buckets[i];
      while (current !== null) {
        allEntries.push([current.key, current.value]);
        current = current.nextNode;
      }
    }
    return allEntries;
  }
}