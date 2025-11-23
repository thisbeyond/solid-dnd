import { describe, it, expect, vi } from "vitest";
import { combineRefs } from "../src/combine-refs";

describe("combineRefs", () => {
  it("should call both ref setters", () => {
    const setRefA = vi.fn();
    const setRefB = vi.fn();
    const combined = combineRefs(setRefA, setRefB);

    const element = document.createElement("div");
    combined(element);

    expect(setRefA).toHaveBeenCalledWith(element);
    expect(setRefB).toHaveBeenCalledWith(element);
  });

  it("should call both setters with null", () => {
    const setRefA = vi.fn();
    const setRefB = vi.fn();
    const combined = combineRefs(setRefA, setRefB);

    combined(null as any);

    expect(setRefA).toHaveBeenCalledWith(null);
    expect(setRefB).toHaveBeenCalledWith(null);
  });

  it("should work with multiple calls", () => {
    const setRefA = vi.fn();
    const setRefB = vi.fn();
    const combined = combineRefs(setRefA, setRefB);

    const element1 = document.createElement("div");
    const element2 = document.createElement("span");

    combined(element1);
    combined(element2);

    expect(setRefA).toHaveBeenCalledTimes(2);
    expect(setRefB).toHaveBeenCalledTimes(2);
    expect(setRefA).toHaveBeenNthCalledWith(1, element1);
    expect(setRefA).toHaveBeenNthCalledWith(2, element2);
  });
});
