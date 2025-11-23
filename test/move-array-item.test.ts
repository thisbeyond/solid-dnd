import { describe, it, expect } from "vitest";
import { moveArrayItem } from "../src/move-array-item";

describe("moveArrayItem", () => {
  it("should move an item forward in the array", () => {
    const array = [1, 2, 3, 4, 5];
    const result = moveArrayItem(array, 1, 3);
    expect(result).toEqual([1, 3, 4, 2, 5]);
  });

  it("should move an item backward in the array", () => {
    const array = [1, 2, 3, 4, 5];
    const result = moveArrayItem(array, 3, 1);
    expect(result).toEqual([1, 4, 2, 3, 5]);
  });

  it("should handle moving to the same position", () => {
    const array = [1, 2, 3, 4, 5];
    const result = moveArrayItem(array, 2, 2);
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  it("should move to the beginning of the array", () => {
    const array = [1, 2, 3, 4, 5];
    const result = moveArrayItem(array, 4, 0);
    expect(result).toEqual([5, 1, 2, 3, 4]);
  });

  it("should move to the end of the array", () => {
    const array = [1, 2, 3, 4, 5];
    const result = moveArrayItem(array, 0, 4);
    expect(result).toEqual([2, 3, 4, 5, 1]);
  });

  it("should not mutate the original array", () => {
    const array = [1, 2, 3, 4, 5];
    const original = [...array];
    moveArrayItem(array, 1, 3);
    expect(array).toEqual(original);
  });

  it("should work with arrays of objects", () => {
    const array = [{ id: 1 }, { id: 2 }, { id: 3 }];
    const result = moveArrayItem(array, 0, 2);
    expect(result).toEqual([{ id: 2 }, { id: 3 }, { id: 1 }]);
  });
});
