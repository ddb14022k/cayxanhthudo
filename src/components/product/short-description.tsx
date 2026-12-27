import { CircleCheckIcon } from "lucide-react";

/** Mô tả ngắn: tách từng <li> để gắn icon của lucide vào đầu dòng */
export function ShortDescription({ html }: { html: string }) {
  const start = html.indexOf("<ul");
  const end = html.lastIndexOf("</ul>");
  const items = start < 0 ? [] : [...html.slice(start, end).matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  const head = start < 0 ? html : html.slice(0, start);
  const tail = start < 0 ? "" : html.slice(end + 5);

  return (
    <div className="rich mb-[30px] rounded-lg bg-mint p-2.5">
      <div dangerouslySetInnerHTML={{ __html: head }} />
      {items.map((item, i) => (
        <div key={i} className="mb-[5px] pb-[5px] text-justify">
          <CircleCheckIcon className="mr-2 inline size-4 -translate-y-px fill-[rgb(226,32,40)] text-white" />
          <span dangerouslySetInnerHTML={{ __html: item }} />
        </div>
      ))}
      {tail && <div dangerouslySetInnerHTML={{ __html: tail }} />}
    </div>
  );
}
