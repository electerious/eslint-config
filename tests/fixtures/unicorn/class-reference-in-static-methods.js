export class Account {
  static defaultName = 'Ada'

  static create() {
    return new this(this.defaultName)
  }

  constructor(name) {
    this.name = name
  }
}
