export class Counter {
  static initial = 0
  #value = Counter.initial
  constructor(value) {
    this.#value = value
  }
  get value() {
    return this.#value
  }
  increment() {
    this.#value++
  }
}
