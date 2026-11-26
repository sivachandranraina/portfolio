export function triggerThunderStrike(x?: number, y?: number) {
  window.dispatchEvent(
    new CustomEvent("thor-thunder-strike", {
      detail: { x, y },
    })
  );
}
