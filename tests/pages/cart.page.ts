import type { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;
  readonly billHeading: Locator;
  readonly emptyCartMessage: Locator;
  readonly backToShoppingButton: Locator;
  readonly clearCartButton: Locator;
  readonly quantityButtons: Locator;
  readonly removeItemButtons: Locator;
  readonly placeOrderButton: Locator;
  readonly orderPlacedConfirmation: Locator;
  readonly purchaseThankYouMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.billHeading = page.getByRole('heading', { name: /Bill/ });
    this.emptyCartMessage = page.getByText('Your cart is empty.', { exact: true });
    this.backToShoppingButton = page.getByRole('button', { name: 'Back to Shopping', exact: true });
    this.clearCartButton = page.getByRole('button', { name: 'Clear Cart', exact: true });
    this.quantityButtons = page.getByRole('button', { name: /^(Increase|Decrease) quantity of .+$/ });
    this.removeItemButtons = page.getByRole('button', { name: /^Remove .+ from cart$/ });
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order', exact: true });
    this.orderPlacedConfirmation = page.getByText('Order Placed Successfully!', { exact: true });
    this.purchaseThankYouMessage = page.getByText('Thank you for your purchase.', { exact: true });
  }

  cartItemRow(productName: string): Locator {
    return this.page.getByRole('img', { name: productName, exact: true }).locator('..').locator('..');
  }

  unitPrice(productName: string, price: string): Locator {
    return this.cartItemRow(productName).getByText(price, { exact: true }).first();
  }

  quantity(productName: string, quantity: number): Locator {
    return this.cartItemRow(productName).getByText(String(quantity), { exact: true });
  }

  increaseQuantity(productName: string): Locator {
    return this.cartItemRow(productName).getByRole('button', { name: `Increase quantity of ${productName}` });
  }

  decreaseQuantity(productName: string): Locator {
    return this.cartItemRow(productName).getByRole('button', { name: `Decrease quantity of ${productName}` });
  }

  removeProductButton(productName: string): Locator {
    return this.cartItemRow(productName).getByRole('button', { name: `Remove ${productName} from cart` });
  }

  async returnToShopping(): Promise<void> {
    await this.backToShoppingButton.click();
  }

  async clearCart(): Promise<void> {
    await this.clearCartButton.click();
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderButton.click();
  }

  grandTotal(total: string): Locator {
    return this.page.getByText('Grand Total', { exact: true }).locator('..').getByText(total, { exact: true });
  }
}
