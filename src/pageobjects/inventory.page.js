const Page = require("./page");

class InventoryPage extends Page {
  get sortDropdown() {
    return $("//select[@data-test='product-sort-container']");
  }

  get cartBadge() {
    return $("//span[@class='shopping_cart_badge']");
  }

  get cartLink() {
    return $("//a[@class='shopping_cart_link']");
  }

  itemContainer(itemName) {
    return `//div[contains(@class, 'inventory_item_name') and text()='${itemName}']/ancestor::div[@class='inventory_item']`;
  }

  addToCartButton(itemName) {
    return $(`${this.itemContainer(itemName)}//button[text()='Add to cart']`);
  }

  removeButton(itemName) {
    return $(`${this.itemContainer(itemName)}//button[text()='Remove']`);
  }

  async sortBy(optionText) {
    await this.sortDropdown.selectByVisibleText(optionText);
  }
  async getAllPrices() {
    const priceElements = await $$("//div[@class='inventory_item_price']");
    const prices = [];
    for (const el of priceElements) {
      const text = await el.getText();
      prices.push(parseFloat(text.replace("$", "")));
    }
    return prices;
  }

  async addItemToCart(itemName) {
    await this.addToCartButton(itemName).click();
  }

  async removeItemFromCart(itemName) {
    await this.removeButton(itemName).click();
  }

  open() {
    return super.open("/inventory.html");
  }
}

module.exports = new InventoryPage();
