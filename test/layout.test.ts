import { describe, it, expect } from "vitest";
import {
  Layout,
  distanceBetweenPoints,
  intersectionRatioOfLayouts,
  layoutsAreEqual,
  layoutContainsPoint,
  transformLayout,
  transformsAreEqual,
  noopTransform,
  stripTransformFromLayout,
} from "../src/layout";

describe("Layout", () => {
  describe("constructor", () => {
    it("should create a layout with floored values", () => {
      const layout = new Layout({ x: 10.5, y: 20.7, width: 100.3, height: 50.9 });
      expect(layout.x).toBe(10);
      expect(layout.y).toBe(20);
      expect(layout.width).toBe(100);
      expect(layout.height).toBe(50);
    });
  });

  describe("getters", () => {
    const layout = new Layout({ x: 10, y: 20, width: 100, height: 50 });

    it("should return correct rect", () => {
      expect(layout.rect).toEqual({ x: 10, y: 20, width: 100, height: 50 });
    });

    it("should return correct left", () => {
      expect(layout.left).toBe(10);
    });

    it("should return correct top", () => {
      expect(layout.top).toBe(20);
    });

    it("should return correct right", () => {
      expect(layout.right).toBe(110);
    });

    it("should return correct bottom", () => {
      expect(layout.bottom).toBe(70);
    });

    it("should return correct center", () => {
      expect(layout.center).toEqual({ x: 60, y: 45 });
    });

    it("should return correct corners", () => {
      expect(layout.corners).toEqual({
        topLeft: { x: 10, y: 20 },
        topRight: { x: 110, y: 20 },
        bottomRight: { x: 10, y: 70 },
        bottomLeft: { x: 110, y: 70 },
      });
    });
  });
});

describe("distanceBetweenPoints", () => {
  it("should calculate correct distance between two points", () => {
    const distance = distanceBetweenPoints({ x: 0, y: 0 }, { x: 3, y: 4 });
    expect(distance).toBe(5);
  });

  it("should return 0 for identical points", () => {
    const distance = distanceBetweenPoints({ x: 5, y: 10 }, { x: 5, y: 10 });
    expect(distance).toBe(0);
  });

  it("should work with negative coordinates", () => {
    const distance = distanceBetweenPoints({ x: -3, y: -4 }, { x: 0, y: 0 });
    expect(distance).toBe(5);
  });
});

describe("intersectionRatioOfLayouts", () => {
  it("should return 0 for non-overlapping layouts", () => {
    const layout1 = new Layout({ x: 0, y: 0, width: 10, height: 10 });
    const layout2 = new Layout({ x: 20, y: 20, width: 10, height: 10 });
    expect(intersectionRatioOfLayouts(layout1, layout2)).toBe(0);
  });

  it("should return correct ratio for partially overlapping layouts", () => {
    const layout1 = new Layout({ x: 0, y: 0, width: 20, height: 20 });
    const layout2 = new Layout({ x: 10, y: 10, width: 20, height: 20 });
    const ratio = intersectionRatioOfLayouts(layout1, layout2);
    // Intersection area: 10x10 = 100
    // Total area: 400 + 400 - 100 = 700
    // Ratio: 100/700 ≈ 0.142857
    expect(ratio).toBeCloseTo(0.142857, 5);
  });

  it("should return 1 for identical layouts", () => {
    const layout1 = new Layout({ x: 0, y: 0, width: 10, height: 10 });
    const layout2 = new Layout({ x: 0, y: 0, width: 10, height: 10 });
    expect(intersectionRatioOfLayouts(layout1, layout2)).toBe(1);
  });

  it("should handle one layout inside another", () => {
    const layout1 = new Layout({ x: 0, y: 0, width: 100, height: 100 });
    const layout2 = new Layout({ x: 25, y: 25, width: 50, height: 50 });
    const ratio = intersectionRatioOfLayouts(layout1, layout2);
    // Intersection area: 50x50 = 2500
    // Total area: 10000 + 2500 - 2500 = 10000
    // Ratio: 2500/10000 = 0.25
    expect(ratio).toBe(0.25);
  });
});

describe("layoutsAreEqual", () => {
  it("should return true for equal layouts", () => {
    const layout1 = new Layout({ x: 10, y: 20, width: 100, height: 50 });
    const layout2 = new Layout({ x: 10, y: 20, width: 100, height: 50 });
    expect(layoutsAreEqual(layout1, layout2)).toBe(true);
  });

  it("should return false for different layouts", () => {
    const layout1 = new Layout({ x: 10, y: 20, width: 100, height: 50 });
    const layout2 = new Layout({ x: 10, y: 20, width: 100, height: 51 });
    expect(layoutsAreEqual(layout1, layout2)).toBe(false);
  });
});

describe("layoutContainsPoint", () => {
  const layout = new Layout({ x: 10, y: 10, width: 100, height: 100 });

  it("should return true for point inside layout", () => {
    expect(layoutContainsPoint(layout, { x: 50, y: 50 })).toBe(true);
  });

  it("should return true for point on layout edge", () => {
    expect(layoutContainsPoint(layout, { x: 10, y: 10 })).toBe(true);
    expect(layoutContainsPoint(layout, { x: 110, y: 110 })).toBe(true);
  });

  it("should return false for point outside layout", () => {
    expect(layoutContainsPoint(layout, { x: 5, y: 50 })).toBe(false);
    expect(layoutContainsPoint(layout, { x: 50, y: 5 })).toBe(false);
    expect(layoutContainsPoint(layout, { x: 115, y: 50 })).toBe(false);
    expect(layoutContainsPoint(layout, { x: 50, y: 115 })).toBe(false);
  });
});

describe("transformLayout", () => {
  it("should apply transform to layout", () => {
    const layout = new Layout({ x: 10, y: 20, width: 100, height: 50 });
    const transformed = transformLayout(layout, { x: 5, y: 10 });
    expect(transformed.x).toBe(15);
    expect(transformed.y).toBe(30);
    expect(transformed.width).toBe(100);
    expect(transformed.height).toBe(50);
  });

  it("should handle negative transforms", () => {
    const layout = new Layout({ x: 10, y: 20, width: 100, height: 50 });
    const transformed = transformLayout(layout, { x: -5, y: -10 });
    expect(transformed.x).toBe(5);
    expect(transformed.y).toBe(10);
  });
});

describe("transformsAreEqual", () => {
  it("should return true for equal transforms", () => {
    expect(transformsAreEqual({ x: 10, y: 20 }, { x: 10, y: 20 })).toBe(true);
  });

  it("should return false for different transforms", () => {
    expect(transformsAreEqual({ x: 10, y: 20 }, { x: 10, y: 21 })).toBe(false);
  });
});

describe("noopTransform", () => {
  it("should return zero transform", () => {
    expect(noopTransform()).toEqual({ x: 0, y: 0 });
  });
});

describe("stripTransformFromLayout", () => {
  it("should strip matrix3d transform", () => {
    const layout = new Layout({ x: 100, y: 200, width: 50, height: 50 });
    const transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 10, 20, 0, 1)";
    const result = stripTransformFromLayout(layout, transform);
    expect(result.x).toBe(90);
    expect(result.y).toBe(180);
    expect(result.width).toBe(50);
    expect(result.height).toBe(50);
  });

  it("should strip matrix transform", () => {
    const layout = new Layout({ x: 100, y: 200, width: 50, height: 50 });
    const transform = "matrix(1, 0, 0, 1, 10, 20)";
    const result = stripTransformFromLayout(layout, transform);
    expect(result.x).toBe(90);
    expect(result.y).toBe(180);
  });

  it("should handle non-matrix transforms", () => {
    const layout = new Layout({ x: 100, y: 200, width: 50, height: 50 });
    const transform = "rotate(45deg)";
    const result = stripTransformFromLayout(layout, transform);
    expect(result.x).toBe(100);
    expect(result.y).toBe(200);
  });
});
