import Link from "next/link";

type ButtonProps = {
  title: string;
  className?: string;
  onClick?: () => void;
  href?: string;
};

export default function Button(props: ButtonProps) {
  const buttonClass = `bg-white relative z-50 flex items-center gap-3 px-5 py-2.5 overflow-hidden
    rounded-lg border-2 font-bold text-sm tracking-wider uppercase transition-all duration-300 group border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white shadow-md shadow-slate-900/50 ${props.className}`;

  if (props.href) {
    return (
      <Link href={props.href} className={buttonClass}>
        {props.title}
      </Link>
    );
  }

  return (
    <button className={buttonClass} onClick={props.onClick}>
      {props.title}
    </button>
  );
}
