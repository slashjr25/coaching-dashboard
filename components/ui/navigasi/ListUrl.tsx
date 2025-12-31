import Link from "next/link";

type LinkItem = {
  href: string;
  label?: string;
  className?: string;
  onClick?: () => void;
};

export default function ListUrl(list: LinkItem) {
  return (
    <div>
      <Link
        href={list.href}
        onClick={list.onClick}
        className="group relative inline-block text-7xl font-medium text-white font-lora"
      >
        {list.label}
        <span className="absolute left-1/2 bottom-0 w-0 h-1 bg-white group-hover:w-full group-hover:left-0 transition-all duration-500 ease-out"></span>
      </Link>
    </div>
  );
}
