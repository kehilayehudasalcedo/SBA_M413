import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";
export interface ProductData {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  stock: number;
}
export class Product {
  public id: number;
  public title: string;
  public description: string;
  public category: string;
  public price: number;
  public discountPercentage: number;
  public stock: number;
  constructor(data: ProductData) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.category = data.category;
    this.price = data.price;
    this.discountPercentage = data.discountPercentage;
    this.stock = data.stock;
  }
  public getPriceWithDiscount(): number {
    const discountDollars: number = calculateDiscount(this.price, this.discountPercentage);
    const finalPrice: number = this.price - discountDollars;
    return Number(finalPrice.toFixed(2));
  }
  public getFinalPriceWithTax(): number {
    const discountedPrice: number = this.getPriceWithDiscount();
    const taxDollars: number = calculateTax(discountedPrice, this.category);
    return Number((discountedPrice + taxDollars).toFixed(2));
  }
  public displayDetails(): void {
    const discountAmount: number = calculateDiscount(this.price, this.discountPercentage);
    const priceAfterDiscount: number = this.getPriceWithDiscount();
    const taxAmount: number = calculateTax(priceAfterDiscount, this.category);
    const totalPrice: number = this.getFinalPriceWithTax();
    console.log("➖➖➖➖➖➖➖➖➖➖➖➖➖➖➖");
    console.log(`Product #${this.id}: ${this.title}`);
    console.log(`Category: ${this.category} | Stock: ${this.stock} units`);
    console.log(`Description: ${this.description}`);
    console.log(`Original Price: $${this.price.toFixed(2)}`);
    console.log(`Discount (${this.discountPercentage}%): -$${discountAmount.toFixed(2)}`);
    console.log(`Price After Discount: $${priceAfterDiscount.toFixed(2)}`);
    console.log(`Estimated Tax: +$${taxAmount.toFixed(2)}`);
    console.log(`Final Total Price: $${totalPrice.toFixed(2)}`);
    console.log("🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰🟰\n");
  }
}