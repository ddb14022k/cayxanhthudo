import { FaFacebookF, FaLinkedinIn, FaPinterestP, FaTwitter } from "react-icons/fa";

const networks = [
  { name: "Facebook", icon: FaFacebookF, color: "bg-[rgb(58,88,157)]", url: "https://www.facebook.com/sharer.php?u=" },
  { name: "Twitter", icon: FaTwitter, color: "bg-[rgb(36,120,186)]", url: "https://twitter.com/share?url=" },
  { name: "Pinterest", icon: FaPinterestP, color: "bg-[rgb(203,35,32)]", url: "https://pinterest.com/pin/create/button/?url=" },
  { name: "LinkedIn", icon: FaLinkedinIn, color: "bg-[rgb(0,114,183)]", url: "https://www.linkedin.com/shareArticle?mini=true&url=" },
];

/** path: đường dẫn trang hiện tại. Đặt NEXT_PUBLIC_SITE_URL khi đưa lên mạng để link chia sẻ đầy đủ. */
export function ShareRow({ path, className }: { path: string; className?: string }) {
  const url = encodeURIComponent((process.env.NEXT_PUBLIC_SITE_URL ?? "") + path);
  return (
    <div className={`mb-[30px] flex h-[50px] items-center bg-[rgb(232,232,232)] pl-2.5 ${className ?? ""}`}>
      <strong className="w-[74px] shrink-0">Chia sẻ</strong>
      <div className="flex gap-[2.4px]">
        {networks.map(({ name, icon: Icon, color, url: base }) => (
          <a key={name} href={base + url} target="_blank" rel="nofollow noopener" aria-label={name} className={`flex size-[30px] items-center justify-center rounded-full text-sm text-white ${color}`}>
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}
