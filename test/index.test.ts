import { describe, expect, it } from "vitest";

import { PriorityQueue } from "../src/index.js";

const compare = (left: number, right: number) => left - right;

describe("PriorityQueue", () => {
  it("orders initial and pushed values", () => {
    const queue = new PriorityQueue(compare, [4, 1, 3]);
    queue.push(2);
    expect(queue.size).toBe(4);
    expect(queue.empty).toBe(false);
    expect(queue.peek()).toBe(1);
    expect([...queue]).toEqual([1, 2, 3, 4]);
    expect(queue.size).toBe(4);
  });

  it("pops and drains in priority order", () => {
    const queue = new PriorityQueue(compare, [5, 2, 4, 1, 3]);
    expect(queue.pop()).toBe(1);
    expect(queue.drain()).toEqual([2, 3, 4, 5]);
    expect(queue.pop()).toBeUndefined();
    expect(queue.empty).toBe(true);
  });

  it("replaces the root or inserts into an empty queue", () => {
    const queue = new PriorityQueue(compare, [1, 3, 2]);
    expect(queue.replace(4)).toBe(1);
    expect(queue.drain()).toEqual([2, 3, 4]);
    expect(queue.replace(7)).toBeUndefined();
    expect(queue.peek()).toBe(7);
  });
});
