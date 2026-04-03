import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export default function PillLink({ href, children, className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:text-blue-600 ${className}`}
    >
      {children}
    </Link>
  );
}
