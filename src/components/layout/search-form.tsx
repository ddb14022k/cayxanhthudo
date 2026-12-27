import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchForm({ variant }: { variant: "header" | "menu" }) {
  const header = variant === "header";
  return (
    <form
      action="/san-pham/"
      role="search"
      className={cn(header && "rounded-[5px] border-2 border-brand-bright")}
    >
      <div className={cn("flex items-center", header && "rounded-[3px] bg-white")}>
        <Input
          type="search"
          name="s"
          aria-label="Tìm kiếm"
          placeholder="Bạn muốn tìm gì..."
          className={cn(
            "min-w-0 flex-1 rounded-none bg-white px-[9.9px] text-[13.19px] text-[#333] md:text-[13.19px]",
            header ? "h-10 border-0 shadow-none" : "h-[33px] border-[#ddd]",
          )}
        />
        <div className={cn(header && "p-1")}>
          <Button
            type="submit"
            aria-label="Tìm"
            className={cn(
              "h-[34px] w-[58px] rounded-l-none rounded-r-[5px] text-white",
              header ? "bg-brand-bright hover:bg-brand-bright" : "rounded-r-none bg-brand hover:bg-brand",
            )}
          >
            <SearchIcon className="size-4" strokeWidth={3} />
          </Button>
        </div>
      </div>
    </form>
  );
}
