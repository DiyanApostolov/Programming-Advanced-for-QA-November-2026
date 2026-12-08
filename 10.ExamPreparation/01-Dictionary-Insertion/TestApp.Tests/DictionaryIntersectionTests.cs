using NUnit.Framework;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace TestApp.Tests;

[TestFixture]
public class DictionaryIntersectionTests
{
    [Test]
    public void Test_Intersect_TwoEmptyDictionaries_ReturnsEmptyDictionary()
    {
        // Arrange
        Dictionary<string, int> firstDictionary = new Dictionary<string, int>();
        Dictionary<string, int> secondDictionary = new Dictionary<string, int>();

        // Act
        Dictionary<string, int> result = DictionaryIntersection.Intersect(firstDictionary, secondDictionary);

        // Assert
        Assert.That(result, Is.Empty);
    }

    [Test]
    public void Test_Intersect_OneEmptyDictionaryAndOneNonEmptyDictionary_ReturnsEmptyDictionary()
    {
        // Arrange
        Dictionary<string, int> firstDictionary = new Dictionary<string, int>();
        Dictionary<string, int> secondDictionary = new Dictionary<string, int>();
        secondDictionary.Add("first", 1);
        secondDictionary.Add("second", 2);
        secondDictionary.Add("third", 3);

        // Act
        Dictionary<string, int> result = DictionaryIntersection.Intersect(firstDictionary, secondDictionary);

        // Assert
        Assert.That(result, Is.Empty);
    }

    [Test]
    public void Test_Intersect_TwoNonEmptyDictionariesWithNoCommonKeys_ReturnsEmptyDictionary()
    {
        // Arrange
        Dictionary<string, int> firstDictionary = new Dictionary<string, int>();
        firstDictionary.Add("one", 1);
        firstDictionary.Add("two", 2);
        firstDictionary.Add("three", 3);

        Dictionary<string, int> secondDictionary = new Dictionary<string, int>();
        secondDictionary.Add("first", 1);
        secondDictionary.Add("second", 2);
        secondDictionary.Add("third", 3);

        // Act
        Dictionary<string, int> result = DictionaryIntersection.Intersect(firstDictionary, secondDictionary);

        // Assert
        Assert.That(result, Is.Empty);
    }

    [Test]
    public void Test_Intersect_TwoNonEmptyDictionariesWithCommonKeysAndValues_ReturnsIntersectionDictionary()
    {
        // Arrange
        Dictionary<string, int> firstDictionary = new Dictionary<string, int>();
        firstDictionary.Add("one", 1);
        firstDictionary.Add("two", 2);
        firstDictionary.Add("three", 3);
        firstDictionary.Add("four", 4);
        firstDictionary.Add("five", 5);
        firstDictionary.Add("six", 6);

        Dictionary<string, int> secondDictionary = new Dictionary<string, int>();
        secondDictionary.Add("first", 1);
        secondDictionary.Add("second", 2);
        secondDictionary.Add("two", 2);
        secondDictionary.Add("third", 3);
        secondDictionary.Add("four", 4);
        secondDictionary.Add("five", 5);
        secondDictionary.Add("nine", 9);
        secondDictionary.Add("ten", 10);

        Dictionary<string, int> expected = new Dictionary<string, int>();
        expected.Add("two", 2);
        expected.Add("four", 4);
        expected.Add("five", 5);


        // Act
        Dictionary<string, int> result = DictionaryIntersection.Intersect(firstDictionary, secondDictionary);

        // Assert
        Assert.That(result, Is.EqualTo(expected));
    }

    [Test]
    public void Test_Intersect_TwoNonEmptyDictionariesWithCommonKeysAndDifferentValues_ReturnsEmptyDictionary()
    {
        // Arrange
        Dictionary<string, int> firstDictionary = new Dictionary<string, int>();
        firstDictionary.Add("one", 1);
        firstDictionary.Add("two", 2);
        firstDictionary.Add("three", 3);

        Dictionary<string, int> secondDictionary = new Dictionary<string, int>();
        secondDictionary.Add("one", 11);
        secondDictionary.Add("two", 22);
        secondDictionary.Add("three", 33);

        // Act
        Dictionary<string, int> result = DictionaryIntersection.Intersect(firstDictionary, secondDictionary);

        // Assert
        Assert.That(result, Is.Empty);
    }
}
