import type { TeamImpact } from "src/queries/getTeamImpact";

type Props = {
  notes: TeamImpact["notes"];
};

const TeamImpactNotes = ({ notes }: Props) => {
  const message = notes.incomplete_picks
    ? "Some gameweeks are missing."
    : notes.rank_curve_status === "unavailable"
      ? "Rank changes are still loading."
      : notes.rank_curve_status === "stale"
        ? "Rank changes may be out of date."
        : null;

  return message && <p className="text-xs text-text/60">{message}</p>;
};

export default TeamImpactNotes;
