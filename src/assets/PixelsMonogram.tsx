import type { JSX, SVGProps } from "react";

export interface PixelsMonogramProps extends SVGProps<SVGSVGElement> {
  readonly variant?: "terracotta" | "white" | "charcoal";
}

const FILL_MAP: Readonly<
  Record<NonNullable<PixelsMonogramProps["variant"]>, string>
> = {
  terracotta: "#52773b",
  white: "#FFFFFF",
  charcoal: "#141614",
};

/**
 * PIXELS interlocking chamfered offset geometric monogram
 * sourced from /public/pixels-logo_01_offset.svg.
 */
export function PixelsMonogram({
  variant = "terracotta",
  className,
  ...props
}: PixelsMonogramProps): JSX.Element {
  const fill = FILL_MAP[variant];

  return (
    <svg
      viewBox="240 240 544 544"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
    >
      <polygon
        points="362.4,260.4 743.2,260.4 586.8,416.8 416.8,416.8 416.8,586.8 260.4,743.2 260.4,362.4"
        fill={fill}
      />
      <polygon
        points="661.6,763.6 280.8,763.6 437.2,607.2 607.2,607.2 607.2,437.2 763.6,280.8 763.6,661.6"
        fill={fill}
      />
    </svg>
  );
}
