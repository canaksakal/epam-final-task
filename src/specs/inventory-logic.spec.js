const LoginPage = require("../pageobjects/login.page");
const InventoryPage = require("../pageobjects/inventory.page");
const { standardUser } = require("../data/user.data");
const { cartScenarios } = require("../data/cart-items.data");

describe("Sorting Validation (UC-1)", () => {
  before(async () => {
    await LoginPage.open();
    await LoginPage.login(standardUser.username, standardUser.password);
  });

  it('should sort item prices in ascending order when "Price (low to high)" is selected', async () => {
    await InventoryPage.sortBy("Price (low to high)");
    const scrapedPrices = await InventoryPage.getAllPrices();
    expect(scrapedPrices.length).toBeGreaterThan(0);
    const ascendingOrder = [...scrapedPrices].sort((a, b) => a - b);
    expect(scrapedPrices).toEqual(ascendingOrder);
  });
});

describe("Cart State Logic (UC-2)", () => {
  beforeEach(async () => {
    await LoginPage.open();
    await browser.execute(() => {
      window.sessionStorage.clear();
      window.localStorage.clear();
    });
    await LoginPage.login(standardUser.username, standardUser.password);
  });

  cartScenarios.forEach(({ itemsToAdd, itemToRemove }) => {
    it(`should update the cart badge 2 -> 1 when adding [${itemsToAdd.join(", ")}] and removing "${itemToRemove}"`, async () => {
      for (const itemName of itemsToAdd) {
        await InventoryPage.addItemToCart(itemName);
      }
      await expect(InventoryPage.cartBadge).toHaveText("2");
      await InventoryPage.removeItemFromCart(itemToRemove);
      await expect(InventoryPage.cartBadge).toHaveText("1");
    });
  });
});
