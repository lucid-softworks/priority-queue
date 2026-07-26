export type Comparator<T> = (left: T, right: T) => number;

/** A binary-heap priority queue whose smallest item is dequeued first. */
export class PriorityQueue<T> implements Iterable<T> {
  private readonly heap: T[] = [];

  constructor(
    private readonly compare: Comparator<T>,
    values: Iterable<T> = [],
  ) {
    for (const value of values) this.push(value);
  }

  get size(): number {
    return this.heap.length;
  }

  get empty(): boolean {
    return this.heap.length === 0;
  }

  peek(): T | undefined {
    return this.heap[0];
  }

  push(value: T): void {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): T | undefined {
    const first = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0 && last !== undefined) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }
    return first;
  }

  replace(value: T): T | undefined {
    if (this.heap.length === 0) {
      this.heap.push(value);
      return undefined;
    }
    const first = this.heap[0];
    this.heap[0] = value;
    this.bubbleDown(0);
    return first;
  }

  drain(): T[] {
    const values: T[] = [];
    while (!this.empty) values.push(this.pop() as T);
    return values;
  }

  *[Symbol.iterator](): Iterator<T> {
    const copy = new PriorityQueue(this.compare, this.heap);
    yield* copy.drain();
  }

  private bubbleUp(index: number): void {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.compare(this.heap[index] as T, this.heap[parent] as T) >= 0)
        return;
      [this.heap[index], this.heap[parent]] = [
        this.heap[parent] as T,
        this.heap[index] as T,
      ];
      index = parent;
    }
  }

  private bubbleDown(index: number): void {
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      let best = index;
      if (
        left < this.heap.length &&
        this.compare(this.heap[left] as T, this.heap[best] as T) < 0
      )
        best = left;
      if (
        right < this.heap.length &&
        this.compare(this.heap[right] as T, this.heap[best] as T) < 0
      )
        best = right;
      if (best === index) return;
      [this.heap[index], this.heap[best]] = [
        this.heap[best] as T,
        this.heap[index] as T,
      ];
      index = best;
    }
  }
}
