**Task description**
"Inventory Logic" Flow

Focus: Data validation, sorting algorithms, and state management.

Launch URL: [https://www.saucedemo.com/](https://www.saucedemo.com/)

_UC-1 Sorting Validation:_
o Login with standard_user.
o Select "Price (low to high)" from the sort dropdown.
o Validation: Scrape the prices of all items on the page and programmatically verify that the array is sorted correctly in ascending order.

_UC-2 Cart State Logic:_
o Add two different items to the cart.
o Verify the cart badge shows "2".
o Remove one item via the "Remove" button on the Inventory page.
o Verify the cart badge updates to "1".

_Technical Requirements:_
Tool: WebDriverIO.
Browsers: Firefox, Edge (Run in Parallel).
Pattern: Page Object Model (POM).
Locators: XPath (Focus on text-based selection).
Parametrization: Use Data Provider for the items being added/removed.
Documentation: Add a README.md explaining the sorting validation logic.

_Ascending Order Explanation:_
We use sort() method for sorting in JS.
Sort() method is normally sorting values in string order.
So we use an arrow function to order as numbers. // sort((a, b) => a - b)
sort((a, b) => a - b); According the function:
if a - b = negative -> a comes first in array
if a - b = pozitive -> b comes first in array
if a - b = zero -> nothing change

let numbers = [4, 2, 3, 1, 5];
numbers.sort((a, b) => a - b);
console.log(numbers); // [1, 2, 3, 4, 5]

## Install Dependencies

```bash
npm install
```

## Run all tests

```bash
npm test
```
