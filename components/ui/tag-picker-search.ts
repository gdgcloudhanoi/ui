/** Lower case without Vietnamese marks, so that "ha noi" finds "Hà Nội". */
function foldText(text: string) {
  return (
    text
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      // Đ is a letter of its own, which NFD leaves alone.
      .replaceAll("đ", "d")
      .trim()
      .replace(/\s+/g, " ")
  )
}

/** Same title, however it was typed. Marks count: "Ha" and "Hà" differ. */
function sameTitle(a: string, b: string) {
  const plain = (text: string) =>
    text.normalize("NFC").toLowerCase().trim().replace(/\s+/g, " ")
  return plain(a) === plain(b)
}

export { foldText, sameTitle }
