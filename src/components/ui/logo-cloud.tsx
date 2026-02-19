import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { cn } from "@/lib/utils";

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  return (
    <div className={cn("flex flex-col items-center gap-6", className)} {...props}>
      <InfiniteSlider gap={40} duration={30} durationOnHover={60}>
        {logos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            width={logo.width ?? 120}
            height={logo.height ?? 40}
            className="h-16 sm:h-20 w-auto object-contain brightness-0 invert opacity-70 hover:opacity-100 transition-opacity"
          />
        ))}
      </InfiniteSlider>
    </div>
  );
}
