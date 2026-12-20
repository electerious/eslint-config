export class Counter {
  #value = 0
  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
  }
}
