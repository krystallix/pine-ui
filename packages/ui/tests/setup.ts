import "@testing-library/jest-dom/vitest";

if (typeof window !== "undefined" && typeof window.PointerEvent === "undefined") {
  window.PointerEvent = MouseEvent as unknown as typeof PointerEvent;
}
