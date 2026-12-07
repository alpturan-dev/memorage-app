import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

function ComingSoonBadge({ className }) {
  const { t } = useTranslation();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-1.5 py-0.5",
        "text-[0.6rem] font-semibold uppercase leading-none tracking-wider text-primary whitespace-nowrap",
        className,
      )}
    >
      {t("comingSoon.comingSoon").replace(/\.+$/, "")}
    </span>
  );
}

export default ComingSoonBadge;
