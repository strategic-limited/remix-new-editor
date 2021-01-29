export const editorStyles = {
  timeline: {
    minHeight: 35,
    defaultHeight: 253,
    maxDifferenceHeightPx: 40,
  },
  canvas: {
    canvasDefaultDifferencePX: 82,
    canvasDifferencePX: 47,
  },
  pageHeightWithoutHeader: '91vh',
  calculateHeight: (value) => `calc(82vh - ${value}px)`,
};
