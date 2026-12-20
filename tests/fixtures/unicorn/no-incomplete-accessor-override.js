class Parent {
  #value = 0
  get value() {
    return this.#value
  }
  set value(value) {
    this.#value = value
  }
}
export class Child extends Parent {
  get value() {
    return super.value
  }
  set value(value) {
    super.value = value
  }
}
