import Link from "next/link";
import { ChevronRightIcon, MailIcon, MapPinIcon } from "lucide-react";
import { images } from "@/config/images";
import { footerAbout, footerPolicy, type MenuItem } from "@/config/menu";
import { site } from "@/config/site";

const title = "mb-[15px] text-xl leading-8 font-bold text-white uppercase";

function ContactLine({ icon: Icon, children }: { icon: typeof MapPinIcon; children: React.ReactNode }) {
  return (
    <li className="relative pl-5">
      <Icon className="absolute top-1.5 left-0 size-3" />
      {children}
    </li>
  );
}

function LinkColumn({ heading, items }: { heading: string; items: MenuItem[] }) {
  return (
    <div className="mb-[22.5px] px-[15px] pt-[25px]">
      <div className={title}>{heading}</div>
      <ul>
        {items.map((item, i) => (
          <li key={item.href} className={i ? "border-t border-white/8" : undefined}>
            <Link href={item.href} className="flex items-center py-1.5 text-white">
              <ChevronRightIcon className="mr-px size-3 shrink-0" strokeWidth={4} />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="text-[15px] leading-6 text-[rgb(241,241,241)]">
      <div className="bg-brand">
        <div className="bg-brand-dark p-[15px]">
          <img src={images.logoLight} alt={site.name} className="mb-[19px] h-20 w-[290px] object-contain object-left" />
          <p className="mb-[5px] font-bold">{site.name}</p>
          <ul>
            {site.addresses.map((address) => (
              <ContactLine key={address} icon={MapPinIcon}>
                {address}
              </ContactLine>
            ))}
            <ContactLine icon={MailIcon}>
              Hotline: {site.phone}
              <br />
              {site.email}
            </ContactLine>
          </ul>
        </div>
        <LinkColumn heading="Về chúng tôi" items={footerAbout} />
        <LinkColumn heading="Chính sách hỗ trợ" items={footerPolicy} />
        {/* Tạm ẩn: chưa có fanpage riêng. Bỏ comment khi đã điền site.facebook.
        <div className="px-[15px] pt-[25px] pb-[22.5px]">
          <div className={title}>Fanpage Facebook</div>
          <a href={site.facebook} target="_blank" rel="noopener">
            <img src={images.photo} alt="Fanpage Facebook" className="h-[176px] w-[300px] object-cover" />
          </a>
        </div>
        */}
      </div>
      <div className="bg-black p-2.5 text-xs leading-[19.2px] text-white">{site.copyright}</div>
    </footer>
  );
}
