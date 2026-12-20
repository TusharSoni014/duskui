import { MapPin } from "lucide-react";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TiltCard } from "@/components/dusk/card/tilt-card";

export default function TiltCardDemo() {
  return (
    <TiltCard
      containerClassName="w-full max-w-xs"
      className="gap-4 p-3 pb-5"
      maxTilt={8}
      glare
    >
      <svg
        aria-hidden
        viewBox="0 0 300 146"
        className="w-full rounded-xl bg-[#30204e] [transform:translateZ(8px)]"
      >
        <circle cx="196" cy="70" r="43" fill="#ffb897" />
        <path fill="#775698" d="M0 84L44 32L83 86L120 58L172 106L237 44L267 76L300 57V146H0Z" />
        <path fill="#493076" d="M0 51L78 108L131 94L184 116L250 83L300 99V146H0Z" />
        <path fill="#201832" d="M0 88L63 101L132 130L223 111L300 68V146H0Z" />
      </svg>
      <CardHeader className="gap-1 px-2 [transform:translateZ(18px)]">
        <CardTitle className="text-xl">Valley of Flowers</CardTitle>
        <CardDescription className="flex items-center gap-1.5">
          <MapPin aria-hidden size={14} /> Uttarakhand, India
        </CardDescription>
      </CardHeader>
    </TiltCard>
  );
}
