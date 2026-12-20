export class Counter {
  #value = 0
  increment() {
    return ++this.#value
  }
}
