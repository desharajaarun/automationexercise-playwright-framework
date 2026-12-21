
const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class ProductsPage extends BasePage {

  constructor(page) {
    super(page);

    // Products page locators
    this.productsLink =
  page.getByRole('link', { name: /Products/ });

    this.allProductsHeading =
      page.getByRole('heading', {
        name: 'All Products',
        exact: true
      });

    this.productsContainer =
      page.locator('.features_items');

    this.firstProductViewLink =
      page.locator('.choose a').first();

    this.homeLink =
  page.getByRole('link', { name: 'Home' });

    // Product detail locators
    this.productInformation =
      page.locator('.product-information');

    this.productName =
      this.productInformation.locator('h2');

    this.productCategory =
      this.productInformation.getByText(/^Category:/);

    this.productPrice =
      this.productInformation.getByText(/^Rs\./);

    this.productAvailability =
      this.productInformation.getByText(/^Availability:/);

    this.productCondition =
      this.productInformation.getByText(/^Condition:/);

    this.productBrand =
      this.productInformation.getByText(/^Brand:/);

    this.searchInput = page.locator('#search_product');
this.searchButton = page.locator('#submit_search');

this.searchedProductsHeading = page.getByRole('heading', {
  name: 'Searched Products',
  exact: true
});

this.searchResults = page.locator(
'.features_items .product-image-wrapper');
  
this.productCards = page.locator('.productinfo.text-center');
this.addToCartLink = 'Add to cart';
this.continueShoppingButton = page.getByRole('button', {
  name: 'Continue Shopping'
});

this.reviewHeading =
  page.getByText('Write Your Review', { exact: true });

this.reviewName =
  page.locator('#name');

this.reviewEmail =
  page.locator('#email');

this.reviewText =
  page.locator('#review');

this.submitReviewButton =
  page.locator('#button-review');

this.reviewSuccessMessage =
  page.getByText('Thank you for your review.', { exact: true });

}

  async clickProductsLink() {
    await this.productsLink.click();
  }

  async verifyProductsPage() {
    await expect(this.page).toHaveURL(/products/);
    await expect(this.allProductsHeading).toBeVisible();
    await expect(this.productsContainer).toBeVisible();
  }

  async openFirstProduct() {
    await this.firstProductViewLink.click();
  }

  async verifyProductDetailsPage() {
    await expect(this.page).toHaveURL(/product_details/);
    await expect(this.productInformation).toBeVisible();

    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

  async verifyProductInformation() {
    await expect(this.productInformation).toBeVisible();
  }

  async setProductQuantity(quantity) {
    await this.page.locator('#quantity').fill(String(quantity));
  }

async addProductToCart() {
  await this.page.locator('button.cart').click();

  await expect(
    this.page.locator('#cartModal')
  ).toBeVisible();
}
  async verifyHomePage() {
  await expect(this.homeLink).toBeVisible();
}

async searchProduct(searchTerm) {
  await this.searchInput.fill(searchTerm);
  await this.searchButton.click();
}

async verifySearchedProducts() {
  await expect(this.searchedProductsHeading).toBeVisible();
}

async verifySearchResults() {
  await expect(this.searchResults.first()).toBeVisible();
}

async addProductToCartByIndex(index) {
  const product = this.page
    .locator('.features_items .product-image-wrapper')
    .nth(index);

  const cartModal = this.page.locator('#cartModal');

  // Ensure the previous cart modal is closed
  await expect(cartModal).toBeHidden();

  await product.scrollIntoViewIfNeeded();
  await product.hover();

  const addToCartButton = product.locator(
    '.productinfo a.add-to-cart'
  );

  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();

  await expect(cartModal).toBeVisible({
    timeout: 10000
  });
}

async continueShopping() {
  const cartModal = this.page.locator('#cartModal');

  const continueButton = cartModal.getByRole('button', {
    name: 'Continue Shopping'
  });

  await expect(continueButton).toBeVisible();
  await continueButton.click();

  await expect(cartModal).toBeHidden({
    timeout: 15000
  });
}
async openProductsPage() {
  await this.clickProductsLink();

  await this.page.waitForLoadState('domcontentloaded');

  if (this.page.url().includes('google_vignette')) {
    await this.navigate('/products');
  }

  try {
  await expect(
    this.page.locator('.features_items')
  ).toBeVisible({ timeout: 15000 });
} catch (error) {
  const pageText = await this.page.locator('body').innerText();

  throw new Error(
    `Products page did not load.\n` +
    `URL: ${this.page.url()}\n` +
    `Page content:\n${pageText.slice(0, 1500)}`
  );
}
}
async verifyHomePageTitle() {
  await expect(this.page).toHaveTitle(/Automation Exercise/);
}

async addFirstSearchedProductToCart() {
  const firstProduct = this.page.locator('.productinfo').first();

  await expect(firstProduct).toBeVisible();
  await firstProduct.hover();
  await firstProduct.getByText('Add to cart').click();
}
async verifyReviewSection() {
  await expect(this.reviewHeading).toBeVisible();
}

async submitProductReview(name, email, review) {
  await this.reviewName.fill(name);
  await this.reviewEmail.fill(email);
  await this.reviewText.fill(review);
  await this.submitReviewButton.click();
}

async verifyReviewSubmitted() {
  await expect(this.reviewSuccessMessage).toBeVisible();
}

}

module.exports = { ProductsPage };
