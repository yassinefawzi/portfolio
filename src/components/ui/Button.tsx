import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants: Record<ButtonVariant, string> = {
  primary: "btn btn-primary focus-ring",
  secondary: "btn btn-secondary focus-ring",
  ghost: "btn btn-ghost focus-ring",
};

export function Button(props: ButtonProps) {
  const classes = cn(variants[props.variant ?? "primary"], props.className);

  if (typeof props.href === "string") {
    const { href, target, rel, onClick, children } = props;
    return (
      <Link href={href} className={classes} target={target} rel={rel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const {
    children,
    className: _className,
    variant: _variant,
    type = "button",
    ...rest
  } = props;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
