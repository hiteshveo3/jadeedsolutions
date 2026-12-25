import Link from "next/link";
import { type ComponentPropsWithoutRef } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "ghost"
  | "white"
  | "outlineWhite"
  | "glass";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d3c] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-[#a6e22e] text-[#0b1f10] hover:bg-[#98d420]",
  secondary: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
  ghost: "text-[#0b1f10] hover:bg-[#f4f6ef]",
  white: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
  outlineWhite: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
  glass: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-[15px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

function classes({ variant = "primary", size = "md", className = "" }: CommonProps) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

type LinkButtonProps = CommonProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

export function LinkButton({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: LinkButtonProps) {
  const classNames = classes({ variant, size, className });
  const external =
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:");

  if (external) {
    return (
      <a
        href={href}
        className={classNames}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = CommonProps & ComponentPropsWithoutRef<"button">;

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={classes({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}
