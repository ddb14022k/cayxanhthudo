export type MenuItem = { label: string; href: string; children?: MenuItem[] };

export const categoryMenu: MenuItem[] = [
  { label: "Cây Xanh Công Trình", href: "/danh-muc/cay-xanh-cong-trinh/" },
  { label: "Cây Xanh Ngoại Thất", href: "/danh-muc/cay-xanh-ngoai-that/" },
  { label: "Cây Xanh Nội Thất", href: "/danh-muc/cay-xanh-noi-that/" },
  { label: "Cây Xanh Quý Hiếm", href: "/danh-muc/cay-xanh-quy-hiem/" },
  { label: "Cây Bóng Mát", href: "/danh-muc/cay-bong-mat/" },
];

export const mainMenu: MenuItem[] = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Giới Thiệu",
    href: "/gioi-thieu/",
    children: [
      { label: "Về Chúng Tôi", href: "/gioi-thieu/" },
      { label: "Tầm Nhìn Sứ Mệnh", href: "/tam-nhin-su-menh/" },
    ],
  },
  { label: "Sản phẩm", href: "/san-pham/" },
  { label: "Báo Giá", href: "/bao-gia-cay-xanh/" },
  {
    label: "Dịch Vụ",
    href: "/dich-vu/",
    children: [
      { label: "Dịch Vụ Chăm Sóc Cây Cảnh", href: "/dich-vu-cham-soc-cay-canh/" },
      { label: "Dịch Vụ Thiết Kế Sân Vườn", href: "/dich-vu-thiet-ke-san-vuon/" },
      { label: "Dịch Vụ Trồng Cây Xanh", href: "/dich-vu-trong-cay-xanh/" },
      { label: "Dịch Vụ Di Dời Cây Xanh", href: "/dich-vu-di-doi-cay-xanh/" },
      { label: "Thu Mua Cây Xanh", href: "/thu-mua-cay-xanh/" },
    ],
  },
  {
    label: "Tin tức",
    href: "/tin-tuc/",
    children: [
      {
        label: "Tư Vấn",
        href: "/tu-van/",
        children: [
          { label: "Chuyên Môn", href: "/chuyen-mon/" },
          { label: "Hỏi Đáp", href: "/hoi-dap/" },
        ],
      },
    ],
  },
  { label: "Dự án", href: "/du-an-da-thuc-hien/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

export const footerAbout: MenuItem[] = [
  { label: "Giới Thiệu", href: "/gioi-thieu/" },
  { label: "Tầm Nhìn Sứ Mệnh", href: "/tam-nhin-su-menh/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

export const footerPolicy: MenuItem[] = [
  { label: "Chính sách và quy định chung", href: "/chinh-sach-va-quy-dinh-chung/" },
  { label: "Chính sách đổi trả hàng", href: "/chinh-sach-doi-tra-hang/" },
  { label: "Chính sách giao hàng", href: "/chinh-sach-giao-hang/" },
  { label: "Chính sách bảo hành", href: "/chinh-sach-bao-hanh/" },
];
