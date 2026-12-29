import type { Locator, Page } from '@playwright/test';

export class ShoppingPage {
  private readonly page: Page;
  readonly productsHeading: Locator;
  readonly shoppingLink: Locator;
  readonly signOutButton: Locator;
  readonly searchInput: Locator;
  readonly categoryFilter: Locator;
  readonly priceFilter: Locator;
  readonly resetFiltersButton: Locator;
  readonly resetAllFiltersButton: Locator;
  readonly noProductsMessage: Locator;
  readonly productAddButtons: Locator;
  readonly checkoutItemsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsHeading = page.getByRole('heading', { name: 'Products' });
    this.shoppingLink = page.getByRole('link', { name: 'Shopping' });
    this.signOutButton = page.getByRole('button', { name: 'Sign Out' });
    this.searchInput = page.getByRole('textbox', { name: 'Search products...' });
    this.categoryFilter = page.getByRole('combobox').nth(0);
    this.priceFilter = page.getByRole('combobox').nth(1);
    this.resetFiltersButton = page.getByRole('button', { name: 'Reset Filters', exact: true });
    this.resetAllFiltersButton = page.getByRole('button', { name: 'Reset All Filters', exact: true });
    this.noProductsMessage = page.getByText('No products found matching your current filters.', { exact: true });
    this.productAddButtons = page.getByRole('button', { name: /^Add to Cart(?: \(\d+\))?$/ });
    this.checkoutItemsButton = page.getByRole('button', { name: /^Checkout Items:/ });
  }

  productCard(productName: string): Locator {
    return this.page.getByText(productName, { exact: true }).locator('..');
  }

  productCategory(productName: string, category: string): Locator {
    return this.productCard(productName).getByText(category, { exact: true });
  }

  productPrice(productName: string, price: string): Locator {
    return this.productCard(productName).getByText(price, { exact: true });
  }

  productCartAction(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: /^Add to Cart(?: \(\d+\))?$/ });
  }

  async filterByCategoryAndPrice(category: string, price: string): Promise<void> {
    await this.categoryFilter.selectOption({ label: category });
    await this.priceFilter.selectOption({ label: price });
  }

  async searchFor(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async resetFilters(): Promise<void> {
    await this.resetFiltersButton.click();
  }

  async resetAllFilters(): Promise<void> {
    await this.resetAllFiltersButton.click();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCartAction(productName).click();
  }

  async openCheckoutItems(): Promise<void> {
    await this.checkoutItemsButton.click();
  }
}
