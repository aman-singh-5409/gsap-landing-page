import { cn } from "@/utils/cn";
import { PropsWithChildren } from "react";

interface ScreenProps extends PropsWithChildren {
  className?: string;
}

const Screen = ({ children, className }: ScreenProps) => {
  return (
    <div className={cn("bg-[#111] h-screen w-full p-8", className)}>{children}</div>
  );
};

export default Screen;
