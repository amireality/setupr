import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#E96900] text-[#0D0D0D] border-2 border-[#0D0D0D] hover:bg-[#D45F00] active:translate-y-0.5",
        ink:
          "bg-[#0D0D0D] text-[#F4F3EE] border-2 border-[#0D0D0D] hover:bg-[#222222] active:translate-y-0.5",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:translate-y-0.5",
        outline:
          "border-2 border-[#0D0D0D] bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#E8E5DC] active:translate-y-0.5",
        secondary:
          "bg-[#E8E5DC] text-[#0D0D0D] border-2 border-[#0D0D0D]/25 hover:border-[#0D0D0D] active:translate-y-0.5",
        ghost:
          "text-[#4A4A48] hover:bg-[#E8E5DC] hover:text-[#0D0D0D]",
        link:
          "text-[#B34D00] underline-offset-4 hover:underline",
        hero:
          "bg-[#E96900] text-[#0D0D0D] font-bold border-2 border-[#0D0D0D] hover:bg-[#FF7700] shadow-[3px_3px_0_#0D0D0D] hover:shadow-[1px_1px_0_#0D0D0D] hover:translate-x-[2px] hover:translate-y-[2px]",
        heroOutline:
          "border-2 border-[#0D0D0D] bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#E8E5DC] active:translate-y-0.5",
        glass:
          "bg-[#FFFFFF] border-2 border-[#0D0D0D]/20 text-[#0D0D0D] hover:border-[#0D0D0D]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-lg px-4 text-xs",
        lg: "h-11 rounded-lg px-6 text-sm",
        xl: "h-12 rounded-xl px-7 text-base",
        icon: "h-10 w-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
