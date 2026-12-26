// Verbindet HTML und 3D: Elemente melden sich hier an, die Szene zeichnet
// die passende Gruppe an deren Position.
const anchors = new Map<string, HTMLElement>();

export const getAnchor = (id: string) => anchors.get(id);

export function registerAnchor(id: string, element: HTMLElement) {
  anchors.set(id, element);
  return () => {
    // Der nächste Screen kann denselben Namen schon übernommen haben
    if (anchors.get(id) === element) anchors.delete(id);
  };
}
