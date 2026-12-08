using System;
using System.Text;
using System.Linq;
using System.Collections.Generic;

using NUnit.Framework;

using TestApp.Product;

namespace TestApp.Tests;

[TestFixture]
public class ProductInventoryTests
{
    private ProductInventory _inventory = null!;
    
    [SetUp]
    public void SetUp()
    {
        this._inventory = new();
    }
    
    [Test]
    public void Test_AddProduct_ProductAddedToInventory()
    {
        // Arrage
        string firstProductName = "Keyboard";
        double firstProductPrice = 13.5;
        int firstProductQuantity = 3;

        string secondProductName = "Mouse";
        double secondProductPrice = 7.45;
        int secondProductQuantity = 5;

        StringBuilder expected = new StringBuilder();
        expected.AppendLine("Product Inventory:");
        expected.AppendLine("Keyboard - Price: $13.50 - Quantity: 3");
        expected.AppendLine("Mouse - Price: $7.45 - Quantity: 5");

        // Act
        _inventory.AddProduct(firstProductName, firstProductPrice, firstProductQuantity);
        _inventory.AddProduct(secondProductName, secondProductPrice, secondProductQuantity);

        string result = _inventory.DisplayInventory();

        // Assert
        Assert.That(result, Is.EqualTo(expected.ToString().Trim()));
    }

    [Test]
    public void Test_DisplayInventory_NoProducts_ReturnsEmptyString()
    {
        // Arrange
        string expected = "Product Inventory:";

        // Act
        string result = _inventory.DisplayInventory();

        // Assert
        Assert.That(result, Is.EqualTo(expected));
    }

    [Test]
    public void Test_DisplayInventory_WithProducts_ReturnsFormattedInventory()
    {
        // Arrage
        string firstProductName = "Laptop";
        double firstProductPrice = 1030.537;
        int firstProductQuantity = 3;

        string secondProductName = "Mouse";
        double secondProductPrice = 55.4575;
        int secondProductQuantity = 5;

        StringBuilder expected = new StringBuilder();
        expected.AppendLine("Product Inventory:");
        expected.AppendLine("Laptop - Price: $1030.54 - Quantity: 3");
        expected.AppendLine("Mouse - Price: $55.46 - Quantity: 5");

        // Act
        _inventory.AddProduct(firstProductName, firstProductPrice, firstProductQuantity);
        _inventory.AddProduct(secondProductName, secondProductPrice, secondProductQuantity);

        string result = _inventory.DisplayInventory();

        // Assert
        Assert.That(result, Is.EqualTo(expected.ToString().Trim()));
    }

    [Test]
    public void Test_CalculateTotalValue_NoProducts_ReturnsZero()
    {
        // Arrange

        // Act
        double result = _inventory.CalculateTotalValue();

        // Assert
        Assert.That(result, Is.Zero);
    }

    [Test]
    public void Test_CalculateTotalValue_WithProducts_ReturnsTotalValue()
    {
        // Arrage
        string firstProductName = "Keyboard";
        double firstProductPrice = 13.5;
        int firstProductQuantity = 3;

        string secondProductName = "Mouse";
        double secondProductPrice = 7.45;
        int secondProductQuantity = 5;

        string thirdProductName = "Monitor";
        double thirdProductPrice = 100.80;
        int thirdProductQuantity = 2;

        _inventory.AddProduct(firstProductName, firstProductPrice, firstProductQuantity);
        _inventory.AddProduct(secondProductName, secondProductPrice, secondProductQuantity);
        _inventory.AddProduct(thirdProductName, thirdProductPrice, thirdProductQuantity);

        double expected = firstProductPrice * firstProductQuantity + 
                          secondProductPrice * secondProductQuantity + 
                          thirdProductPrice * thirdProductQuantity;

        // Act
        double result = _inventory.CalculateTotalValue();

        // Assert
        Assert.That(result, Is.EqualTo(expected));
    }
}
