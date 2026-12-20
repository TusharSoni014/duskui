import { SparklesText } from "@/components/dusk/sparkles-text/sparkles-text";

export default function SparklesTextDensity() {
  return (
    <div className="grid w-full gap-8 text-center sm:grid-cols-3">
      <div className="space-y-2">
        <SparklesText count={2} className="text-2xl font-semibold text-foreground">
          Sparse
        </SparklesText>
        <p className="text-xs text-muted-foreground">count=2</p>
      </div>
      <div className="space-y-2">
        <SparklesText className="text-2xl font-semibold text-foreground">
          Default
        </SparklesText>
        <p className="text-xs text-muted-foreground">count=4</p>
      </div>
      <div className="space-y-2">
        <SparklesText count={8} size={[6, 12]} seed={42} className="text-2xl font-semibold text-foreground">
          Busy
        </SparklesText>
        <p className="text-xs text-muted-foreground">count=8</p>
      </div>
    </div>
  );
}
