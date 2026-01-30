import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /* Primary - Brown background */
        default: "bg-primary text-primary-foreground rounded-button text-medium font-semibold hover:opacity-90 shadow-md hover:shadow-lg transition-all",
        /* Secondary - Brown border */
        outline: "border border-primary bg-transparent text-primary rounded-button text-medium font-semibold hover:bg-surface-variant shadow-sm hover:shadow-md transition-all",
        /* Text - Brown text */
        ghost: "text-primary bg-transparent rounded-button text-medium font-semibold hover:bg-surface-variant transition-all",
        /* Destructive - Dark brown */
        destructive: "bg-error text-on-error rounded-button text-medium font-semibold hover:opacity-90 shadow-md hover:shadow-lg transition-all",
        /* Link */
        link: "text-primary underline-offset-4 hover:underline text-medium font-semibold transition-all",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-10 px-4",
        lg: "h-14 px-8",
        icon: "h-12 w-12 rounded-full",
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
