import { Product, ProductData } from "./models/Product.js";
import { createProductFetcher } from "./services/apiService.js";
import { AppError } from "./utils/errorHandler.js";
const loadButton = document.getElementById("load-btn") as HTMLButtonElement | null;
const productGrid = document.getElementById("product-grid") as HTMLElement | null;
const errorBox = document.getElementById("error-box") as HTMLElement | null;
function renderProducts(products: Product[]): void {
  if (!productGrid) return;
  productGrid.innerHTML = "";
  products.forEach((product: Product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h2>${product.title}</h2>
      <p><strong>Category:</strong> ${product.category}</p>
      <p>${product.description}</p>
      <p>Original Price: $${product.price.toFixed(2)}</p>
      <p>After Discount (${product.discountPercentage}%): $${product.getPriceWithDiscount().toFixed(2)}</p>
      <p class="price-final">Total With Tax: $${product.getFinalPriceWithTax().toFixed(2)}</p>
    `;
    productGrid.appendChild(card);
  });
}
if (loadButton) {
  loadButton.addEventListener("click", async () => {
    if (errorBox) errorBox.classList.add("hidden");
    try {
      const fetchSix = createProductFetcher(6);
      const data: ProductData[] = await fetchSix();
      const instances: Product[] = data.map((item: ProductData) => new Product(item));
      renderProducts(instances);
    } catch (error: unknown) {
      if (errorBox) {
        errorBox.classList.remove("hidden");
        errorBox.textContent = error instanceof AppError ? error.message : "Failed to load products.";
      }
    }
  });
}