import { describe, it, expect } from "vitest";
import { closestCenter, closestCorners, mostIntersecting } from "../src/collision";
import { Layout } from "../src/layout";
import type { Draggable, Droppable } from "../src/drag-drop-context";

const createDraggable = (
  x: number,
  y: number,
  width: number,
  height: number
): Draggable => {
  const layout = new Layout({ x, y, width, height });
  return {
    id: "draggable-1",
    node: null as any,
    layout,
    transformed: layout,
    transform: { x: 0, y: 0 },
  };
};

const createDroppable = (
  id: string,
  x: number,
  y: number,
  width: number,
  height: number
): Droppable => {
  const layout = new Layout({ x, y, width, height });
  return {
    id,
    node: null as any,
    layout,
  };
};

describe("closestCenter", () => {
  it("should find the closest droppable by center distance", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const droppables = [
      createDroppable("drop-1", 100, 100, 20, 20),
      createDroppable("drop-2", 55, 55, 20, 20),
      createDroppable("drop-3", 200, 200, 20, 20),
    ];

    const result = closestCenter(draggable, droppables, { activeDroppableId: null });
    expect(result?.id).toBe("drop-2");
  });

  it("should return null when no droppables available", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const result = closestCenter(draggable, [], { activeDroppableId: null });
    expect(result).toBeNull();
  });

  it("should prefer active droppable on tie", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const droppables = [
      createDroppable("drop-1", 60, 60, 20, 20),
      createDroppable("drop-2", 60, 60, 20, 20),
    ];

    const result = closestCenter(draggable, droppables, { activeDroppableId: "drop-2" });
    expect(result?.id).toBe("drop-2");
  });
});

describe("closestCorners", () => {
  it("should find the closest droppable by corner distance", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const droppables = [
      createDroppable("drop-1", 100, 100, 20, 20),
      createDroppable("drop-2", 52, 52, 20, 20),
      createDroppable("drop-3", 200, 200, 20, 20),
    ];

    const result = closestCorners(draggable, droppables, { activeDroppableId: null });
    expect(result?.id).toBe("drop-2");
  });

  it("should return null when no droppables available", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const result = closestCorners(draggable, [], { activeDroppableId: null });
    expect(result).toBeNull();
  });

  it("should prefer active droppable on tie", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const droppables = [
      createDroppable("drop-1", 50, 50, 10, 10),
      createDroppable("drop-2", 50, 50, 10, 10),
    ];

    const result = closestCorners(draggable, droppables, { activeDroppableId: "drop-2" });
    expect(result?.id).toBe("drop-2");
  });
});

describe("mostIntersecting", () => {
  it("should find the most intersecting droppable", () => {
    const draggable = createDraggable(50, 50, 20, 20);
    const droppables = [
      createDroppable("drop-1", 60, 60, 20, 20), // small intersection
      createDroppable("drop-2", 55, 55, 20, 20), // larger intersection
      createDroppable("drop-3", 100, 100, 20, 20), // no intersection
    ];

    const result = mostIntersecting(draggable, droppables, { activeDroppableId: null });
    expect(result?.id).toBe("drop-2");
  });

  it("should return null when no droppables intersect", () => {
    const draggable = createDraggable(50, 50, 10, 10);
    const droppables = [
      createDroppable("drop-1", 100, 100, 20, 20),
      createDroppable("drop-2", 200, 200, 20, 20),
    ];

    const result = mostIntersecting(draggable, droppables, { activeDroppableId: null });
    expect(result).toBeNull();
  });

  it("should return droppable for complete overlap", () => {
    const draggable = createDraggable(50, 50, 20, 20);
    const droppables = [createDroppable("drop-1", 50, 50, 20, 20)];

    const result = mostIntersecting(draggable, droppables, { activeDroppableId: null });
    expect(result?.id).toBe("drop-1");
  });

  it("should prefer active droppable on tie", () => {
    const draggable = createDraggable(50, 50, 20, 20);
    const droppables = [
      createDroppable("drop-1", 55, 55, 20, 20),
      createDroppable("drop-2", 55, 55, 20, 20),
    ];

    const result = mostIntersecting(draggable, droppables, { activeDroppableId: "drop-2" });
    expect(result?.id).toBe("drop-2");
  });
});
