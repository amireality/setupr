import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-2xl transition-[border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] p-6 bg-[#FFFFFF] border border-[#252A30]/12 hover:border-[#252A30]/30 hover:-translate-y-0.5 justify-between flex flex-col gap-5",
        className
      )}
    >
      {header}
      <div>
        <div className="flex items-center gap-2.5 mb-2">
          {icon}
          <h3 className="font-display font-semibold text-base text-[#252A30]">
            {title}
          </h3>
        </div>
        <p className="font-body text-sm text-[#565C64] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
