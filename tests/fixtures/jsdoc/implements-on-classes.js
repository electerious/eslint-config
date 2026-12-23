/**
 * @interface
 */
export class Shape {
  area() {
    throw new Error('Implement area')
  }
}

/**
 * @implements {Shape}
 */
export class Square {
  area() {
    return 4
  }
}
