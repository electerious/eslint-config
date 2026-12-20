export class Account {
  #name = ''
  get name() {
    return this.#name
  }
  set name(name) {
    this.#name = name
  }
}
