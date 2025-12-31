type MetodeListProps = {
  number: string | number;
  title: string;
  description: string;
  borderColor?: string;
  numberColor?: string;
  textAlign?: "left" | "center" | "right";
  padding?: string;
  borderPosition?: "left" | "right" 
};

export default function MetodeList({
  number,
  title,
  description,
  borderColor = "border-blue-500",
  numberColor = "text-blue-500",
  textAlign = "left",
  padding = "px-6",
  borderPosition = "left"
}: MetodeListProps) {
  const textAlignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[textAlign];

  const borderPositionClass = {
    left: "border-l-4",
    right: "border-r-4"
  } [borderPosition];

  return (
    <main
      className={`${borderPositionClass} ${borderColor} ${padding} py-2 ${textAlignClass}`}
    >
      <span className={`text-xl font-bold ${numberColor}`}>{number}</span>
      <h3 className="text-2xl font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </main>
  );
}
