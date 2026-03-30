import { cn } from "@/shared/utils/cn";
import type { ContainerProps } from "@/shared/types/components.types";

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}
