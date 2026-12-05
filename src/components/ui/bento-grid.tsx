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
        "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto",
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
        "row-span-1 rounded-2xl transition-[border-color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] p-6 bg-[#1c1a18] hover:bg-[#211f1c] border border-[rgba(239,233,222,0.08)] hover:border-[rgba(239,233,222,0.16)] justify-between flex flex-col gap-5",
        className
      )}
    >
      {header}
      <div>
        <div className="flex items-center gap-2.5 mb-2">
          {icon}
          <h3 className="font-display font-medium text-base text-[#efe9de]">
            {title}
          </h3>
        </div>
        <p className="font-body text-sm text-[#aaa398] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
