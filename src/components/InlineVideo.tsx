import { VIDEO_POSTERS } from "@/lib/utils";

// 正文里的 .mp4 链接自动渲染为原生播放器：自托管视频，不引入任何第三方播放器脚本
// （与 privacy 页"唯一第三方脚本=分析标签"的承诺保持一致）
export default function InlineVideo({
  src,
  label,
}: {
  src: string;
  label?: string;
}) {
  // 竖屏演示视频限宽居中，避免桌面端拉成巨幅黑块
  return (
    <figure className="my-6">
      <video
        controls
        preload="none"
        playsInline
        poster={VIDEO_POSTERS[src]}
        src={src}
        aria-label={label ?? "Demo video"}
        className="block w-full max-w-[420px] mx-auto rounded-xl border border-gray-200 bg-black"
      />
      {label && (
        <figcaption className="text-xs text-gray-400 text-center mt-2">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
