// Đo giao diện của trang đang mở. Dùng được cho cả web gốc và bản clone.
// Chạy bằng Playwright MCP:
//   browser_evaluate { function: <nội dung file này>, filename: "docs/reference/measure/<tên>.txt", format: "string" }
// Mỗi dòng: thẻ.class | x,y,rộng,cao | cỡ chữ/độ đậm/dòng | màu chữ | nền | padding | margin | bo góc | viền | chữ
() => {
  const seen = new Map();
  const rows = [];
  const short = (c) => c.replace(/rgba?\(([^)]+)\)/g, "($1)").replace(/ /g, "");
  for (const el of document.querySelectorAll("body *")) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "BR", "PATH", "IFRAME"].includes(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    if (r.width < 2 || r.height < 2 || s.display === "none" || s.visibility === "hidden") continue;
    if (r.right <= 0 || r.left >= innerWidth) continue;
    const cls = (typeof el.className === "string" ? el.className : "").trim().split(/\s+/).slice(0, 3).join(".");
    const key = el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (cls ? "." + cls : "");
    const n = seen.get(key) || 0;
    seen.set(key, n + 1);
    if (n >= 1) continue; // chỉ lấy phần tử đầu tiên của mỗi loại
    const own = [...el.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent.trim()).join(" ").slice(0, 30);
    const bg = s.backgroundColor === "rgba(0, 0, 0, 0)" ? "-" : short(s.backgroundColor);
    const border = [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].every((w) => w === "0px")
      ? "-" : `${s.borderTopWidth} ${s.borderBottomWidth} ${s.borderTopStyle} ${short(s.borderTopColor)}`;
    const visual = own || bg !== "-" || border !== "-" || s.padding !== "0px" || s.margin !== "0px" || el.tagName === "IMG";
    if (!visual) continue;
    rows.push([
      key,
      [r.x, r.y + scrollY, r.width, r.height].map(Math.round).join(","),
      `${s.fontSize}/${s.fontWeight}/${s.lineHeight}`,
      short(s.color), bg, s.padding, s.margin, s.borderRadius, border, own,
    ].join(" | "));
  }
  return `URL ${location.href}\nVIEWPORT ${innerWidth}x${innerHeight} PAGE_HEIGHT ${document.body.scrollHeight}\n` + rows.join("\n");
}
