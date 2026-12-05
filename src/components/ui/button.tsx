import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-[#df611b] active:scale-[0.98]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-[0.98]",
        outline:
          "border border-[rgba(239,233,222,0.12)] bg-[#262421] text-foreground hover:bg-[#2e2b27] hover:border-[rgba(239,233,222,0.2)] active:scale-[0.98]",
        secondary:
          "bg-secondary text-secondary-foreground border border-[rgba(239,233,222,0.08)] hover:bg-[#2e2b27] active:scale-[0.98]",
        ghost:
          "text-[#aaa398] hover:bg-secondary hover:text-foreground",
        link:
          "text-[#f08243] underline-offset-4 hover:underline",
        hero:
          "bg-primary text-primary-foreground font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#df611b] active:scale-[0.98]",
        heroOutline:
          "border border-[rgba(239,233,222,0.14)] bg-[#262421] text-foreground hover:bg-[#2e2b27] active:scale-[0.98]",
        glass:
          "bg-[#1c1a18] border border-[rgba(239,233,222,0.1)] text-foreground hover:bg-[#262421]",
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
