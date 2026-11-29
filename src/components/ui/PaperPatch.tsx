import type { SVGProps } from "react";

type PaperPatchVariant = "hero" | "band" | "central";

interface PaperPatchProps extends SVGProps<SVGSVGElement> {
  variant: PaperPatchVariant;
}

const patchPaths: Record<PaperPatchVariant, string> = {
  hero:
    "M8 29C15 9 31 5 49 9C67 13 83 7 95 19C108 32 102 66 87 82C72 98 51 92 34 94C17 96 4 83 3 65C2 50 2 41 8 29Z",
  band:
    "M0 34C180 8 300 55 470 33C650 9 790 52 960 31C1130 11 1280 49 1440 25V327C1260 352 1130 310 960 333C790 357 640 314 470 337C300 359 155 319 0 345Z",
  central:
    "M6 38C15 12 35 6 55 11C76 16 93 9 98 30C103 52 92 84 73 91C52 99 35 87 18 89C1 91 -1 61 6 38Z",
};

const mobileBandPath =
  "M0 18C240 9 400 26 650 17C900 8 1160 24 1440 14V342C1180 351 930 336 680 344C430 352 210 337 0 347Z";

const viewBoxes: Record<PaperPatchVariant, string> = {
  hero: "0 0 100 100",
  band: "0 0 1440 360",
  central: "0 0 100 100",
};

export function PaperPatch({ variant, className = "", ...props }: PaperPatchProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none text-paper ${className}`}
      fill="currentColor"
      focusable="false"
      preserveAspectRatio="none"
      viewBox={viewBoxes[variant]}
      {...props}
    >
      {variant === "band" ? (
        <>
          <path className="md:hidden" d={mobileBandPath} />
          <path className="hidden md:block" d={patchPaths.band} />
        </>
      ) : (
        <path d={patchPaths[variant]} />
      )}
    </svg>
  );
}
