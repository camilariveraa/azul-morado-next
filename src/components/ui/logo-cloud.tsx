import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { cn } from "@/lib/utils";

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  invert?: boolean;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  return (
    <div className={cn("flex flex-col items-center gap-6", className)} {...props}>
      <InfiniteSlider gap={40} duration={30} durationOnHover={60}>
        {logos.map((logo) => (
          <div
            key={logo.alt}
            className="flex items-center justify-center h-20 sm:h-24 px-6"
          >
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width ?? 120}
              height={logo.height ?? 40}
              className={cn("h-12 sm:h-16 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity", logo.invert && "brightness-0 invert")}
            />
          </div>
        ))}
      </InfiniteSlider>
    </div>
  );
}
