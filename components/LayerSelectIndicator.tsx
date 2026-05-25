import { MaterialIcon } from "./MaterialIcon";

type LayerSelectIndicatorProps = {
  checked: boolean;
  /** 供屏幕阅读器朗读 */
  label?: string;
  className?: string;
};

/**
 * 层面卡片选中标记：墨绿填充 + 细描边，替代系统蓝色 checkbox
 */
export function LayerSelectIndicator({
  checked,
  label = "已选中",
  className = "",
}: LayerSelectIndicatorProps) {
  return (
    <span
      className={`relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border-2 transition-all duration-300 ease-out ${className} ${
        checked
          ? "border-primary bg-primary shadow-[0_2px_8px_rgba(39,46,32,0.18)]"
          : "border-outline-variant/70 bg-surface-container-lowest group-hover:border-primary/35"
      }`}
      aria-hidden
    >
      <span
        className={`absolute inset-[3px] rounded-[1px] bg-primary-fixed/0 transition-opacity duration-300 ${
          checked ? "opacity-0" : "opacity-100 group-hover:opacity-30"
        }`}
      />
      <MaterialIcon
        name="check"
        size={18}
        className={`relative z-[1] transition-all duration-300 ${
          checked
            ? "text-on-primary opacity-100 scale-100"
            : "text-primary opacity-0 scale-75"
        }`}
      />
      <span className="sr-only">{checked ? label : "未选中"}</span>
    </span>
  );
}
