const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    // Checkout locators
    this.registerLoginLink = page.getByRole('link', {
      name: /Register \/ Login/i
    });

    this.addressDetails = page.getByText('Address Details', {
      exact: true
    });

    this.reviewOrder = page.getByText('Review Your Order', {
      exact: true
    });

    this.orderMessage = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByText('Place Order', {
      exact: true
    });

    // Payment locators
    this.paymentHeading = page.getByRole('heading', {
      name: 'Payment',
      exact: true
    });

    this.nameOnCard = page.locator('[name="name_on_card"]');
    this.cardNumber = page.locator('[name="card_number"]');
    this.cvc = page.locator('[name="cvc"]');
    this.expiryMonth = page.locator('[name="expiry_month"]');
    this.expiryYear = page.locator('[name="expiry_year"]');

    this.payButton = page.getByText('Pay and Confirm Order', {
      exact: true
    });

    this.orderPlacedHeading = page.getByRole('heading', {
      name: 'Order Placed!',
      exact: true
    });

    // Invoice locator
    this.downloadInvoiceLink = page.getByText('Download Invoice', {
      exact: true
    });

    // Address locators
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
  }

  async verifyRegisterLoginOption() {
    await expect(this.registerLoginLink).toBeVisible();
  }

  async clickRegisterLogin() {
    await this.registerLoginLink.click();
  }

  async verifyCheckoutDetails() {
    await expect(this.addressDetails).toBeVisible();
    await expect(this.reviewOrder).toBeVisible();
  }

  async enterOrderMessage(message) {
    await this.orderMessage.fill(message);
  }

  async clickPlaceOrder() {
    await this.placeOrderLink.click();
  }

  async verifyPaymentPage() {
    await expect(this.paymentHeading).toBeVisible();
  }

  async fillPaymentDetails(payment) {
    await this.nameOnCard.fill(payment.nameOnCard);
    await this.cardNumber.fill(payment.cardNumber);
    await this.cvc.fill(payment.cvc);
    await this.expiryMonth.fill(payment.expiryMonth);
    await this.expiryYear.fill(payment.expiryYear);
  }

  async confirmPayment() {
    await this.payButton.click();
  }

  async verifyOrderPlaced() {
    await expect(this.orderPlacedHeading).toBeVisible();
  }

  async verifyDeliveryAddress(user) {
    await expect(this.deliveryAddress).toContainText(user.address1);
    await expect(this.deliveryAddress).toContainText(user.city);
    await expect(this.deliveryAddress).toContainText(user.state);
    await expect(this.deliveryAddress).toContainText(user.zipcode);
    await expect(this.deliveryAddress).toContainText(user.mobile);
  }

  async verifyBillingAddress(user) {
    await expect(this.billingAddress).toContainText(user.address1);
    await expect(this.billingAddress).toContainText(user.city);
    await expect(this.billingAddress).toContainText(user.state);
    await expect(this.billingAddress).toContainText(user.zipcode);
    await expect(this.billingAddress).toContainText(user.mobile);
  }

  async verifyDownloadInvoiceOption() {
    await expect(this.downloadInvoiceLink).toBeVisible();
  }

  async downloadInvoice() {
    const downloadPromise = this.page.waitForEvent('download');

    await this.downloadInvoiceLink.click();

    return await downloadPromise;
  }
}

module.exports = { CheckoutPage };
