# FlowLine Preservation

## DO NOT MODIFY

The FlowLine in the Reordify website must remain as-is.

### Current State (PRESERVED)
- SVG class: `flow-line block` (visible on all screens)
- Opacity: 0.85
- Z-index: 0
- Stroke width: 3
- Gradient path with purple-to-green
- Animated active flow on scroll

### File Location
`d:/Working with ai/Reordify/codesign-2026-04-26T10-04-03.html`

### CSS (lines 82-100)
```css
.flow-line {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  width: 980px;
  height: 100%;
  pointer-events: none;
  opacity: 0.85;
  z-index: 0;
}
.flow-path {
  fill: none;
  stroke: url(#flowGradient);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 12 10;
  opacity: 1;
}
```

### SVG (line 274)
```jsx
<svg className="flow-line block" viewBox="0 0 980 4400" ...>
```

### Why This Matters
- This is the signature visual element of the design
- It creates the unique "flowing" aesthetic
- Must be visible on all screen sizes
- User explicitly requested to preserve this exact state
