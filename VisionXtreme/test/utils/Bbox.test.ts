import { Bbox, bboxEquals, generateBboxId, normalizeBbox } from "../../src/utils/Bbox";

describe("bboxEquals", () => {
    it("returns true for identical bboxes", () => {
        const bbox1: Bbox = {
            startX: 0,
            startY: 0,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: true,
        };
        const bbox2: Bbox = {
            startX: 0,
            startY: 0,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: true,
        };

        expect(bboxEquals(bbox1, bbox2)).toBe(true);
    });

    it("returns true for identical bboxes, from which one is selected and another is not", () => {
        const bbox1: Bbox = {
            startX: 0,
            startY: 0,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: false,
        };
        const bbox2: Bbox = {
            startX: 0,
            startY: 0,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: true,
        };

        expect(bboxEquals(bbox1, bbox2)).toBe(true);
    });

    it("returns false for different bboxes", () => {
        const bbox1: Bbox = {
            startX: 0,
            startY: 1,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: true,
        };
        const bbox2: Bbox = {
            startX: 0,
            startY: 0,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: true,
        };

        expect(bboxEquals(bbox1, bbox2)).toBe(false);
    });
});

describe("generateBboxId", () => {
    it("generates a correct bbox id", () => {
        const bbox: Bbox = {
            startX: 0,
            startY: 1,
            rectWidth: 10,
            rectHeight: 20,
            label: "TEST_LABEL",
            isSelected: true,
        };

        expect(generateBboxId(bbox)).toEqual("0-1-10-20");
    });
});

describe("normalizeBbox", () => {
    const testCases: { bbox: Bbox; normalizedBbox: Bbox }[] = [
        {
            bbox: {
                startX: 0,
                startY: 1,
                rectWidth: 10,
                rectHeight: 20,
                label: "TEST_LABEL",
                isSelected: true,
            },
            normalizedBbox: {
                startX: 0,
                startY: 1,
                rectWidth: 10,
                rectHeight: 20,
                label: "TEST_LABEL",
                isSelected: true,
            },
        },
        {
            bbox: {
                startX: 100,
                startY: 100,
                rectWidth: -10,
                rectHeight: -20,
                label: "TEST_LABEL",
                isSelected: true,
            },
            normalizedBbox: {
                startX: 90,
                startY: 80,
                rectWidth: 10,
                rectHeight: 20,
                label: "TEST_LABEL",
                isSelected: true,
            },
        },
        {
            bbox: {
                startX: 100,
                startY: 100,
                rectWidth: -10,
                rectHeight: 20,
                label: "TEST_LABEL",
                isSelected: false,
            },
            normalizedBbox: {
                startX: 90,
                startY: 100,
                rectWidth: 10,
                rectHeight: 20,
                label: "TEST_LABEL",
                isSelected: false,
            },
        },
        {
            bbox: {
                startX: 80,
                startY: 70,
                rectWidth: 25,
                rectHeight: -30,
                label: "TEST_LABEL",
                isSelected: true,
            },
            normalizedBbox: {
                startX: 80,
                startY: 40,
                rectWidth: 25,
                rectHeight: 30,
                label: "TEST_LABEL",
                isSelected: true,
            },
        },
    ];

    test.each(testCases)("normalize $bbox", ({ bbox, normalizedBbox }) => {
        expect(normalizeBbox(bbox)).toEqual(normalizedBbox);
    });
});
