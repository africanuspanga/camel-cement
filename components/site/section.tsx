import { cn } from "@/lib/utils";

type Surface = "canvas" | "white" | "deep" | "green" | "subtle" | "wash";

const surfaceClasses: Record<Surface, string> = {
  canvas: "bg-concrete-50",
  white: "bg-white",
  deep: "bg-concrete-900 text-white",
  /* The anchor band. Deep enough to read as near-black at a glance, green
     enough to be unmistakable — the opposite of the flat mid-green field the
     holding company uses. One per page, never more. */
  green: "bg-camel-green-800 text-white",
  subtle: "bg-concrete-100",
  wash: "bg-camel-yellow-50",
};

const DARK_SURFACES: Surface[] = ["deep", "green"];

export function Section({
  surface = "canvas",
  className,
  children,
  id,
}: {
  surface?: Surface;
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-12 md:py-20 lg:py-24",
        surfaceClasses[surface],
        className
      )}
    >
      {children}
    </section>
  );
}

export function isDarkSurface(surface: Surface) {
  return DARK_SURFACES.includes(surface);
}

export function Eyebrow({
  children,
  className,
  onDark = false,
}: {
  children: React.ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <p
      className={cn(
        "text-eyebrow",
        onDark ? "text-camel-green-300" : "text-camel-green-700",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  heading,
  body,
  onDark = false,
  align = "left",
  className,
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  onDark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "flex items-center gap-2.5",
            align === "center" && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1 w-8 rounded-full",
              onDark ? "bg-camel-green-300" : "bg-camel-green-500"
            )}
          />
          <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2
        className={cn(
          "text-h2 text-balance",
          onDark ? "text-white" : "text-concrete-950"
        )}
      >
        {heading}
      </h2>
      {body ? (
        <p
          className={cn(
            "text-lead",
            onDark ? "text-white/76" : "text-concrete-800"
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
