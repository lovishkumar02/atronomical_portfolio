import Image from "next/image";
import { astraAssets, type AstraPose } from "@/lib/assets";

type AstraProps = {
  pose: AstraPose;
  className?: string;
  eager?: boolean;
  sizes: string;
};

export function Astra({
  pose,
  className = "",
  eager = false,
  sizes,
}: AstraProps) {
  const asset = astraAssets[pose];

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      className={`astra-image h-auto w-full ${className}`}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      placeholder="blur"
    />
  );
}
