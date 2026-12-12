import { Product, ProductData } from "./models/Product.js";
import { createProductFetcher, fetchProductById } from "./services/apiService.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { handleError } from "./utils/errorHandler.js";
async function runApplication(): Promise<void> {
  console.log("▶️\n Starting E-Commerce Product Management System\n");
  try {
    const fetchFiveProducts = createProductFetcher(5);
    const rawProducts: ProductData[] = await fetchFiveProducts();
    const productInstances: Product[] = rawProducts.map((item: ProductData) => new Product(item));
    console.log(`✅\n Successfully loaded ${productInstances.length} products from DummyJSON API:\n`);
    productInstances.forEach((product: Product) => {
      product.displayDetails();
    });
    console.log("‼️\n Testing Specific Grocery Product (ID: 16 - Apple)");
    const groceryData: ProductData = await fetchProductById(16);
    const groceryProduct: Product = new Product(groceryData);
    groceryProduct.displayDetails();
    const sampleTax: number = calculateTax(groceryProduct.getPriceWithDiscount(), groceryProduct.category);
    console.log(`✅Verified Grocery Tax (3% rate) for ${groceryProduct.title}: $${sampleTax.toFixed(2)}\n`);
    console.log("❌ Testing Error Handling with Non-Existent Product (ID: 99999) \n");
    await fetchProductById(99999);
  } catch (error: unknown) {
    handleError(error);
  }
}
runApplication();