/** A numbered grey photo with a head and shoulders in the upper part, for demos. */
export function placeholderPhoto(number: number, portrait = false) {
  const [width, height] = portrait ? [1440, 2160] : [2160, 1440]
  const x = width / 2
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
<rect width="100%" height="100%" fill="#bdc1c6"/>
<circle cx="${x}" cy="520" r="200" fill="#5f6368"/>
<path d="M${x - 420} ${height}V1100a320 320 0 0 1 320-320h200a320 320 0 0 1 320 320V${height}z" fill="#5f6368"/>
<text x="${x}" y="1240" font-family="sans-serif" font-size="320" font-weight="700" text-anchor="middle" fill="#fff">${number}</text>
</svg>`

  return {
    src: `data:image/svg+xml,${encodeURIComponent(svg)}`,
    width,
    height,
    alt: `Ảnh mẫu ${number}`,
  }
}
