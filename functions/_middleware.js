// Cá nhân hóa tiêu đề và mô tả Open Graph khi gửi link kèm ?to=Tên (hoặc ?guest=Tên)
export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  const raw = url.searchParams.get("to") || url.searchParams.get("guest") || "";
  const guest = raw.replace(/\s+/g, " ").trim().slice(0, 80);
  const type = res.headers.get("content-type") || "";
  if (!guest || !type.includes("text/html")) return res;

  const titleWithGuest = `Kính gửi ${guest} | Thiệp cưới Thùy Tiên & Thành Trung`;
  const descWithGuest = `Kính gửi ${guest} đến dự buổi tiệc chung vui cùng Thùy Tiên & Thành Trung • 10:30 Chủ nhật, 10.01.2027 tại Tư gia (Vĩnh Long).`;

  return new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(titleWithGuest);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", titleWithGuest);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", titleWithGuest);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", descWithGuest);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", descWithGuest);
      },
    })
    .transform(res);
}
