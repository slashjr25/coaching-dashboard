type CardManfaatProps = {
  number?: string | number;
  title: string;
  description: string;
  position?: "left" | "right";
  bgColor?: string;
  borderColor?: string;
  hasNumber? : boolean;
  hasGrid?: boolean;
};

export default function SidelineCard({
  number,
  title,
  description,
  position = "left",
  bgColor = "bg-yellow",
  borderColor = "border-yellow",
  hasNumber = false,
  hasGrid = false,
}: CardManfaatProps) {
  const isLeft = position === "left";

  return (
    <div className={`${hasGrid ? "md:grid md:grid-cols-2" : "max-w-md"} relative md:gap-12 items-start`}>
      {/* Number Badge */}
      {hasNumber && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10 hidden md:block">
          <span className={`flex items-center justify-center w-12 h-12 rounded-full ${bgColor} text-white font-bold`}>
            {number}
          </span>
        </div>
      )}

      <div
        className={`
          p-4 sm:p-6 bg-white shadow-lg md:shadow-xl rounded-xl 
          ${isLeft ? "md:col-start-1" : "md:col-start-2"} 
          ${isLeft ? `border-r-4 ${borderColor}` : `border-l-4 ${borderColor}`} 
          hover:shadow-2xl transition-shadow duration-300 
          ${isLeft ? "md:text-right" : "md:text-left"}
        `}
      >
        <h3 className="text-xl sm:text-2xl font-semibold font-lora text-slate-900 mb-2 sm:mb-3">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
