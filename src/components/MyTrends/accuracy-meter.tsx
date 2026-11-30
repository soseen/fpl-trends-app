type Props = {
  stratum: 1 | 2 | 3 | null;
  sampleSize: number;
  sampleStatus?: "final" | "refreshing" | "stale" | "unavailable";
};

const targetSample = { 1: 10_000, 2: 10_000, 3: 20_000 };
const levels = [
  { label: "Unavailable", color: "" },
  { label: "Low", color: "bg-rose-400" },
  { label: "Medium", color: "bg-amber-400" },
  { label: "High", color: "bg-emerald-400" },
] as const;

const confidenceLevel = ({ stratum, sampleSize, sampleStatus }: Props): 0 | 1 | 2 | 3 => {
  if (stratum === null || sampleSize <= 0 || sampleStatus === "unavailable") return 0;
  const coverage = sampleSize / targetSample[stratum];
  if (coverage < 0.33 || sampleStatus === "stale") return 1;
  if (coverage < 0.66 || sampleStatus === "refreshing") return 2;
  return 3;
};

const AccuracyMeter = (props: Props) => {
  const level = confidenceLevel(props);
  const { label, color } = levels[level];
  return (
    <div
      role="meter"
      aria-label="Accuracy"
      aria-valuemin={0}
      aria-valuemax={3}
      aria-valuenow={level}
      aria-valuetext={label}
      className="flex items-center gap-1.5 text-xs text-text/65"
    >
      <span aria-hidden="true">Accuracy</span>
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[7, 10, 13].map((height, index) => (
          <span
            key={height}
            className={`w-[5px] rounded-sm ${index < level ? color : "bg-accent4"}`}
            style={{ height }}
          />
        ))}
      </span>
    </div>
  );
};

export default AccuracyMeter;
