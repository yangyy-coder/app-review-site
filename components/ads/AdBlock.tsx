type AdBlockProps = {
  title?: string;
  description?: string;
  compact?: boolean;
};

export default function AdBlock({
  title = "Responsive AdSense Unit",
  description = "Place your ad code here",
  compact = false,
}: AdBlockProps) {
  return (
    <div
      className={`rounded-2xl border border-dashed border-gray-300 bg-gray-50 text-center ${
        compact ? "p-6" : "p-8"
      }`}
    >
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-xs text-gray-400">{description}</p>
    </div>
  );
}
