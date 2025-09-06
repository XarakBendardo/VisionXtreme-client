import { zIndex } from "material-ui/styles";
import { objectEquals } from "../../src/utils/comparators";

describe("objectEquals", () => {
    // identical
    const testIdenticalTestCases: { a: object; b: object }[] = [
        { a: {}, b: {} },
        { a: { num: 1 }, b: { num: 1 } },
        { a: { num: -1.5, str: "str" }, b: { num: -1.5, str: "str" } },
        { a: { num: 2, str: "str", subObj: { num: 1 } }, b: { num: 2, str: "str", subObj: { num: 1 } } },
    ];

    test.each(testIdenticalTestCases)("returns true for identical objects", ({ a, b }) => {
        expect(objectEquals(a, b)).toBe(true);
    });

    // different
    const testDifferentTestCases: { a: object; b: object }[] = [
        { a: {}, b: { num: 1 } },
        { a: { num: 2 }, b: { num: 1 } },
        { a: { num: -1.5, str: "str" }, b: { num: -1.5, str: "strr" } },
        { a: { num: 3, str: "stre", str2: "str2" }, b: { num: 2, str: "str", subObj: { num: 1 } } },
    ];

    test.each(testDifferentTestCases)("returns false for different objects", ({ a, b }) => {
        expect(objectEquals(a, b)).toBe(false);
    });

    // position
    const combinedTestCases = [...testIdenticalTestCases, ...testDifferentTestCases];
    test.each(combinedTestCases)("return the same regardless of arguments order", ({ a, b }) => {
        expect(objectEquals(a, b)).toEqual(objectEquals(b, a));
    });
});
