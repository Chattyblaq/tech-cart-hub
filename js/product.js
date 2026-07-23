export class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  withTax() {
    return this.price * 1.16;
  }
}

export class DiscountedProduct extends Product {
  constructor(id, name, price, discount) {
    super(id, name, price);
    this.discount = discount;
  }

  withTax() {
    return this.price * (1 - this.discount / 100) * 1.16;
  }
}